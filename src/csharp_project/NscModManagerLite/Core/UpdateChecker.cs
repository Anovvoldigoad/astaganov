using System;
using System.IO;
using System.Net;
using System.Text;

namespace NscModManagerLite.Core
{
    public class UpdateInfo
    {
        public bool HasUpdate { get; set; }
        public string NewVersion { get; set; }
        public string Changelog { get; set; }
        public string DownloadUrl { get; set; }
    }

    public class UpdateChecker
    {
        private const string CurrentVersion = "1.0.0";
        private readonly string _updateUrl;

        public UpdateChecker(string updateUrl = null)
        {
            // Fallback to local API or public repo
            _updateUrl = updateUrl ?? "https://your-api-url/api/updates";
        }

        public UpdateInfo CheckForUpdates()
        {
            UpdateInfo info = new UpdateInfo
            {
                HasUpdate = false,
                NewVersion = CurrentVersion,
                Changelog = "No changelog available.",
                DownloadUrl = ""
            };

            try
            {
                // Classic WebClient is 100% compatible and synchronous, perfect for Wine
                using (WebClient client = new WebClient())
                {
                    client.Encoding = Encoding.UTF8;
                    client.Headers.Add("user-agent", "NSCModManagerLite-UpdateChecker/1.0");

                    string response = client.DownloadString(_updateUrl);
                    if (!string.IsNullOrEmpty(response))
                    {
                        ParseUpdateResponse(response, info);
                    }
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Update check failed: " + ex.Message);
                info.Changelog = "Update check failed: " + ex.Message;
            }

            return info;
        }

        private void ParseUpdateResponse(string json, UpdateInfo info)
        {
            try
            {
                // Manual lightweight parsing to avoid external dependencies like Newtonsoft.Json
                string version = ExtractJsonValue(json, "latestVersion");
                string downloadUrl = ExtractJsonValue(json, "downloadUrl");
                
                // For changelog, let's extract the changelog block or description
                string changelog = ExtractJsonValue(json, "changelog");

                if (!string.IsNullOrEmpty(version))
                {
                    info.NewVersion = version;
                    info.DownloadUrl = downloadUrl;
                    info.Changelog = changelog.Replace("\\n", "\n").Replace("\\r", "\r");

                    // Simple comparison: check if latest version is different from local version
                    if (IsNewerVersion(CurrentVersion, version))
                    {
                        info.HasUpdate = true;
                    }
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error parsing update JSON: " + ex.Message);
            }
        }

        private bool IsNewerVersion(string current, string latest)
        {
            try
            {
                Version vCurrent = new Version(current);
                Version vLatest = new Version(latest);
                return vLatest > vCurrent;
            }
            catch
            {
                return current != latest; // String fallback
            }
        }

        private string ExtractJsonValue(string json, string key)
        {
            string keySearch = $"\"{key}\"";
            int keyIdx = json.IndexOf(keySearch, StringComparison.OrdinalIgnoreCase);
            if (keyIdx < 0) return "";

            int colonIdx = json.IndexOf(':', keyIdx + keySearch.Length);
            if (colonIdx < 0) return "";

            // Check if it's an array, object, or string
            int startQuoteIdx = json.IndexOf('"', colonIdx + 1);
            if (startQuoteIdx < 0)
            {
                // Might be number or boolean or array
                int endCommaIdx = json.IndexOf(',', colonIdx + 1);
                if (endCommaIdx < 0) endCommaIdx = json.IndexOf('}', colonIdx + 1);
                if (endCommaIdx < 0) return "";

                return json.Substring(colonIdx + 1, endCommaIdx - colonIdx - 1).Trim();
            }

            int endQuoteIdx = json.IndexOf('"', startQuoteIdx + 1);
            if (endQuoteIdx < 0) return "";

            return json.Substring(startQuoteIdx + 1, endQuoteIdx - startQuoteIdx - 1);
        }
    }
}
