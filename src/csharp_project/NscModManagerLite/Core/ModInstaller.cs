using System;
using System.IO;
using System.IO.Compression;
using System.Text;

namespace NscModManagerLite.Core
{
    public class ModMetadata
    {
        public string Name { get; set; }
        public string Author { get; set; }
        public string Version { get; set; }
        public string Description { get; set; }
        public string CompatibleGame { get; set; } // "Storm4" or "StormConnections" or "Both"
    }

    public class ModInstaller
    {
        private readonly ConfigManager _config;

        public ModInstaller(ConfigManager config)
        {
            _config = config;
        }

        public string InstallMod(string archivePath, string gameKey, Action<string> logCallback)
        {
            if (!File.Exists(archivePath))
                throw new FileNotFoundException("Mod archive file not found", archivePath);

            string ext = Path.GetExtension(archivePath).ToLower();
            if (ext != ".nsc" && ext != ".ensc" && ext != ".uns" && ext != ".unse" && ext != ".nus4" && ext != ".nscmod" && ext != ".nscpkg" && ext != ".zip")
            {
                throw new ArgumentException("Unsupported mod format. Use .nsc, .ensc, .uns, .unse, .nus4, .nscmod, or .zip");
            }

            logCallback?.Invoke($"Analyzing custom mod package archive: {Path.GetFileName(archivePath)}...");

            // Target directory
            string gameModDir = Path.Combine(_config.ModStoragePath, gameKey);
            if (!Directory.Exists(gameModDir))
            {
                Directory.CreateDirectory(gameModDir);
            }

            string tempExtractDir = Path.Combine(Path.GetTempPath(), "NscModInstall_" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(tempExtractDir);

            try
            {
                // Unzip mod to temp folder
                logCallback?.Invoke("Extracting files...");
                ZipFile.ExtractToDirectory(archivePath, tempExtractDir);

                // Parse manifest.json or .cpk.info, or create a default one
                string manifestPath = Path.Combine(tempExtractDir, "manifest.json");
                string cpkInfoPath = Path.Combine(tempExtractDir, ".cpk.info");
                ModMetadata meta = new ModMetadata();
                int priority = 13; // Default NSC priority
                bool isEncrypted = false;

                if (File.Exists(cpkInfoPath))
                {
                    logCallback?.Invoke("Found '.cpk.info' metadata file. Parsing priority & encryption rules...");
                    try
                    {
                        string[] cpkLines = File.ReadAllLines(cpkInfoPath, Encoding.UTF8);
                        foreach (string line in cpkLines)
                        {
                            string trim = line.Trim();
                            if (trim.StartsWith("Priority=", StringComparison.OrdinalIgnoreCase))
                            {
                                int.TryParse(trim.Substring(9), out priority);
                            }
                            else if (trim.StartsWith("Encrypted=", StringComparison.OrdinalIgnoreCase))
                            {
                                bool.TryParse(trim.Substring(10), out isEncrypted);
                            }
                        }
                        logCallback?.Invoke($"   -> Load Priority: {priority} | Encryption Flag: {isEncrypted}");
                    }
                    catch (Exception ex)
                    {
                        logCallback?.Invoke($"[WARNING] Failed to parse '.cpk.info': {ex.Message}");
                    }
                }

                if (File.Exists(manifestPath))
                {
                    logCallback?.Invoke("Found mod manifest.json. Parsing details...");
                    string manifestContent = File.ReadAllText(manifestPath, Encoding.UTF8);
                    meta = ParseManifest(manifestContent);
                }
                else
                {
                    logCallback?.Invoke("No manifest.json found. Creating default metadata from file name...");
                    meta.Name = Path.GetFileNameWithoutExtension(archivePath).Replace("_", " ").Trim();
                    meta.Author = "Unknown";
                    meta.Version = "1.0.0";
                    meta.Description = $"Mod package imported with priority {priority}.";
                    meta.CompatibleGame = gameKey;

                    // Write default manifest to temp folder
                    string json = $"{{\n  \"Name\": \"{meta.Name}\",\n  \"Author\": \"{meta.Author}\",\n  \"Version\": \"{meta.Version}\",\n  \"Description\": \"{meta.Description}\",\n  \"CompatibleGame\": \"{meta.CompatibleGame}\"\n}}";
                    File.WriteAllText(manifestPath, json, Encoding.UTF8);
                }

                // Sanitize folder name
                string cleanName = SanitizeFileName(meta.Name);
                string finalModFolder = Path.Combine(gameModDir, cleanName);

                if (Directory.Exists(finalModFolder))
                {
                    logCallback?.Invoke($"Mod '{meta.Name}' already exists. Overwriting current files...");
                    Directory.Delete(finalModFolder, true);
                }

                Directory.CreateDirectory(finalModFolder);

                // Move extracted files to the final mod folder
                CopyDirectory(tempExtractDir, finalModFolder);

                logCallback?.Invoke($"Successfully installed: {meta.Name} (v{meta.Version}) by {meta.Author}!");
                return finalModFolder;
            }
            finally
            {
                // Cleanup temp folder
                try
                {
                    if (Directory.Exists(tempExtractDir))
                    {
                        Directory.Delete(tempExtractDir, true);
                    }
                }
                catch { }
            }
        }

        private string SanitizeFileName(string name)
        {
            var invalidChars = Path.GetInvalidFileNameChars();
            var sb = new StringBuilder();
            foreach (char c in name)
            {
                if (Array.IndexOf(invalidChars, c) < 0)
                {
                    sb.Append(c);
                }
                else
                {
                    sb.Append('_');
                }
            }
            return sb.ToString().Trim();
        }

        private void CopyDirectory(string sourceDir, string destDir)
        {
            foreach (string file in Directory.GetFiles(sourceDir, "*", SearchOption.AllDirectories))
            {
                string relPath = file.Substring(sourceDir.Length + 1);
                string targetFile = Path.Combine(destDir, relPath);
                string targetDir = Path.GetDirectoryName(targetFile);

                if (!Directory.Exists(targetDir))
                {
                    Directory.CreateDirectory(targetDir);
                }

                File.Copy(file, targetFile, true);
            }
        }

        private ModMetadata ParseManifest(string content)
        {
            // Simple manual JSON parsing to avoid heavy external dependencies like Newtonsoft.Json
            ModMetadata meta = new ModMetadata
            {
                Name = "Unnamed Mod",
                Author = "Unknown",
                Version = "1.0.0",
                Description = "No description provided.",
                CompatibleGame = "Both"
            };

            try
            {
                string[] lines = content.Split(new[] { '\n', '\r' }, StringSplitOptions.RemoveEmptyEntries);
                foreach (string line in lines)
                {
                    string trimmed = line.Trim();
                    if (!trimmed.Contains(":")) continue;

                    int idx = trimmed.IndexOf(':');
                    string key = trimmed.Substring(0, idx).Trim(' ', '"', ',', ':');
                    string val = trimmed.Substring(idx + 1).Trim(' ', '"', ',', ':');

                    if (key.Equals("Name", StringComparison.OrdinalIgnoreCase)) meta.Name = val;
                    else if (key.Equals("Author", StringComparison.OrdinalIgnoreCase)) meta.Author = val;
                    else if (key.Equals("Version", StringComparison.OrdinalIgnoreCase)) meta.Version = val;
                    else if (key.Equals("Description", StringComparison.OrdinalIgnoreCase)) meta.Description = val;
                    else if (key.Equals("CompatibleGame", StringComparison.OrdinalIgnoreCase)) meta.CompatibleGame = val;
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error parsing manifest: " + ex.Message);
            }

            return meta;
        }
    }
}
