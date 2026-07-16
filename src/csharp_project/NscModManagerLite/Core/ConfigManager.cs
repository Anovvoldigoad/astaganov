using System;
using System.Collections.Generic;
using System.IO;
using System.Text;

namespace NscModManagerLite.Core
{
    public class ConfigManager
    {
        private readonly string _configPath;
        private readonly Dictionary<string, Dictionary<string, string>> _iniData;

        public string Storm4Path
        {
            get => GetValue("Paths", "Storm4Path", "");
            set => SetValue("Paths", "Storm4Path", value);
        }

        public string StormConnectionsPath
        {
            get => GetValue("Paths", "StormConnectionsPath", "");
            set => SetValue("Paths", "StormConnectionsPath", value);
        }

        public string ModStoragePath
        {
            get => GetValue("Paths", "ModStoragePath", Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "CustomMods"));
            set => SetValue("Paths", "ModStoragePath", value);
        }

        public int ActiveGame
        {
            get => int.TryParse(GetValue("Settings", "ActiveGame", "1"), out int val) ? val : 1;
            set => SetValue("Settings", "ActiveGame", value.ToString());
        }

        public string DpiAwareMode
        {
            get => GetValue("Settings", "DpiAwareMode", "System");
            set => SetValue("Settings", "DpiAwareMode", value);
        }

        public ConfigManager(string configPath = null)
        {
            _configPath = configPath ?? Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "config.ini");
            _iniData = new Dictionary<string, Dictionary<string, string>>(StringComparer.OrdinalIgnoreCase);
            Load();
        }

        public void Load()
        {
            _iniData.Clear();
            if (!File.Exists(_configPath))
            {
                // Create defaults
                Storm4Path = "";
                StormConnectionsPath = "";
                ModStoragePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "CustomMods");
                ActiveGame = 1; // Default to Storm Connections
                DpiAwareMode = "System";
                Save();
                return;
            }

            string currentSection = "";
            foreach (var line in File.ReadAllLines(_configPath, Encoding.UTF8))
            {
                string trimmed = line.Trim();
                if (string.IsNullOrEmpty(trimmed) || trimmed.StartsWith(";") || trimmed.StartsWith("#"))
                    continue;

                if (trimmed.StartsWith("[") && trimmed.EndsWith("]"))
                {
                    currentSection = trimmed.Substring(1, trimmed.Length - 2).Trim();
                    if (!_iniData.ContainsKey(currentSection))
                    {
                        _iniData[currentSection] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                    }
                }
                else if (trimmed.Contains("="))
                {
                    int idx = trimmed.IndexOf('=');
                    string key = trimmed.Substring(0, idx).Trim();
                    string val = trimmed.Substring(idx + 1).Trim();

                    if (!string.IsNullOrEmpty(currentSection))
                    {
                        if (!_iniData.ContainsKey(currentSection))
                        {
                            _iniData[currentSection] = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                        }
                        _iniData[currentSection][key] = val;
                    }
                }
            }
        }

        public void Save()
        {
            try
            {
                var sb = new StringBuilder();
                foreach (var section in _iniData)
                {
                    sb.AppendLine($"[{section.Key}]");
                    foreach (var kvp in section.Value)
                    {
                        sb.AppendLine($"{kvp.Key}={kvp.Value}");
                    }
                    sb.AppendLine();
                }
                File.WriteAllText(_configPath, sb.ToString(), Encoding.UTF8);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Failed to save config: " + ex.Message);
            }
        }

        private string GetValue(string section, string key, string defaultValue)
        {
            if (_iniData.TryGetValue(section, out var keys))
            {
                if (keys.TryGetValue(key, out string value))
                {
                    return value;
                }
            }
            return defaultValue;
        }

        private void SetValue(string section, string key, string value)
        {
            if (!_iniData.TryGetValue(section, out var keys))
            {
                keys = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                _iniData[section] = keys;
            }
            keys[key] = value;
        }
    }
}
