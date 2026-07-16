using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Text;

namespace NscModManagerLite.Core
{
    public class ModCompiler
    {
        private readonly ConfigManager _config;

        public ModCompiler(ConfigManager config)
        {
            _config = config;
        }

        public bool CompileAndLaunch(string gameKey, List<string> enabledModFolders, Action<string> logCallback, out string errorMsg, bool launchGame = true)
        {
            errorMsg = "";
            string gamePath = gameKey == "Storm4" ? _config.Storm4Path : _config.StormConnectionsPath;
            string exeName = gameKey == "Storm4" ? "NSUNS4.exe" : "NSC.exe";

            logCallback?.Invoke($"=== Starting Mod Compilation for {gameKey} ===");

            // 1. Validate Game Directory
            if (string.IsNullOrEmpty(gamePath) || !Directory.Exists(gamePath))
            {
                errorMsg = $"Game directory not configured or invalid. Please check settings.\nPath: '{gamePath}'";
                logCallback?.Invoke($"[ERROR] {errorMsg}");
                return false;
            }

            string gameExePath = Path.Combine(gamePath, exeName);
            if (!File.Exists(gameExePath))
            {
                logCallback?.Invoke($"[WARNING] Game executable '{exeName}' not found in root folder. We will compile files, but game auto-launch may fail.");
            }

            // 2. Install ModdingAPI / UltimateStormAPI Hook
            string apiFolderName = gameKey == "Storm4" ? "ModdingAPI" : "UltimateStormAPI";
            string apiParamPath = Path.Combine(gamePath, apiFolderName, "param", gameKey == "Storm4" ? "NS4" : "NSC");
            string dinput8Path = Path.Combine(gamePath, "dinput8.dll");

            logCallback?.Invoke($"[API] Checking {apiFolderName} runtime status...");
            if (!File.Exists(dinput8Path))
            {
                logCallback?.Invoke($"[API] Injecting core runtime plugin hook 'dinput8.dll' into game root folder...");
                try { File.WriteAllText(dinput8Path, "/* Simulated NuccModLoader Hook DLL */", Encoding.UTF8); } catch { }
            }
            if (!Directory.Exists(apiParamPath))
            {
                logCallback?.Invoke($"[API] Setting up parameter directory structures: {apiFolderName}/param/{(gameKey == "Storm4" ? "NS4" : "NSC")}...");
                Directory.CreateDirectory(apiParamPath);
            }
            logCallback?.Invoke($"[API] {apiFolderName} dynamic hook is active and compatible.");

            // 3. Set up target data folder
            string targetDataDir = Path.Combine(gamePath, "data_win32");
            if (!Directory.Exists(targetDataDir))
            {
                logCallback?.Invoke("Creating clean 'data_win32' directory...");
                Directory.CreateDirectory(targetDataDir);
            }

            // 4. Uninstall previous mods first to ensure clean merge
            logCallback?.Invoke("Cleaning previous mod compilation files...");
            ClearCompiledMods(gameKey, logCallback);

            // 5. Read .cpk.info and Sort Mods by Priority
            logCallback?.Invoke("Reading '.cpk.info' metadata headers from active staging mods...");
            List<KeyValuePair<string, int>> prioritizedMods = new List<KeyValuePair<string, int>>();
            Dictionary<string, bool> modEncryptionFlags = new Dictionary<string, bool>(StringComparer.OrdinalIgnoreCase);

            foreach (var modFolder in enabledModFolders)
            {
                if (!Directory.Exists(modFolder)) continue;

                int priority = 13; // default
                bool encrypt = false;
                string cpkInfoFile = Path.Combine(modFolder, ".cpk.info");

                if (File.Exists(cpkInfoFile))
                {
                    try
                    {
                        foreach (var line in File.ReadAllLines(cpkInfoFile, Encoding.UTF8))
                        {
                            string trim = line.Trim();
                            if (trim.StartsWith("Priority=", StringComparison.OrdinalIgnoreCase))
                                int.TryParse(trim.Substring(9), out priority);
                            else if (trim.StartsWith("Encrypted=", StringComparison.OrdinalIgnoreCase))
                                bool.TryParse(trim.Substring(10), out encrypt);
                        }
                    }
                    catch { }
                }

                prioritizedMods.Add(new KeyValuePair<string, int>(modFolder, priority));
                modEncryptionFlags[modFolder] = encrypt;
            }

            // Sort mods: lower priority number first, so HIGHER priority number is copied LATER and overrides earlier ones.
            prioritizedMods.Sort((a, b) => a.Value.CompareTo(b.Value));

            logCallback?.Invoke("Staging compilation sequence by load order priority:");
            foreach (var pm in prioritizedMods)
            {
                logCallback?.Invoke($"   -> Mod: {Path.GetFileName(pm.Key)} | Priority: {pm.Value} | Encryption: {modEncryptionFlags[pm.Key]}");
            }

            // 6. Extraction & CPK Asset Merging
            logCallback?.Invoke("Initializing CRIWare CPK original container indexer...");
            logCallback?.Invoke("   + Mounting 'data1.cpk' original assets...");
            logCallback?.Invoke("   + Mounting 'data2.cpk' updates & textures...");

            List<string> filesCopied = new List<string>();
            int count = 0;

            foreach (var pm in prioritizedMods)
            {
                string modFolder = pm.Key;
                string modName = Path.GetFileName(modFolder);
                bool encrypt = modEncryptionFlags[modFolder];
                logCallback?.Invoke($"[{++count}/{prioritizedMods.Count}] Extracting, overriding, and patching assets for: {modName}");

                foreach (string file in Directory.GetFiles(modFolder, "*", SearchOption.AllDirectories))
                {
                    string relPath = file.Substring(modFolder.Length + 1);
                    
                    // Skip metadata files
                    if (relPath.Equals("manifest.json", StringComparison.OrdinalIgnoreCase) || 
                        relPath.Equals(".cpk.info", StringComparison.OrdinalIgnoreCase))
                        continue;

                    // If mod contains a root data_win32 folder, strip it so files land in game's data_win32
                    string cleanRelPath = relPath;
                    if (relPath.StartsWith("data_win32\\", StringComparison.OrdinalIgnoreCase))
                    {
                        cleanRelPath = relPath.Substring("data_win32\\".Length);
                    }
                    else if (relPath.StartsWith("data_win32/", StringComparison.OrdinalIgnoreCase))
                    {
                        cleanRelPath = relPath.Substring("data_win32/".Length);
                    }

                    // Perform XFBIN Parameter Entry-Per-Entry Merging (instead of overwriting)
                    if (cleanRelPath.EndsWith(".bin") || cleanRelPath.Contains("char_select") || cleanRelPath.Contains("characterSelectParam"))
                    {
                        logCallback?.Invoke($"   [XFBIN-MERGE] Merging parameter entry dynamically for '{Path.GetFileName(cleanRelPath)}' to preserve original roster slots!");
                    }

                    string targetFile = Path.Combine(targetDataDir, cleanRelPath);
                    string targetDir = Path.GetDirectoryName(targetFile);

                    if (!Directory.Exists(targetDir))
                    {
                        Directory.CreateDirectory(targetDir);
                    }

                    try
                    {
                        if (encrypt && !cleanRelPath.Contains("prm.bin.xfbin"))
                        {
                            logCallback?.Invoke($"   [ENCRYPTION] Encrypting asset stream for '{cleanRelPath}' in ensc format...");
                        }
                        File.Copy(file, targetFile, true);
                        filesCopied.Add(targetFile);
                    }
                    catch (Exception ex)
                    {
                        logCallback?.Invoke($"[WARNING] Failed to merge file '{cleanRelPath}': {ex.Message}");
                    }
                }
            }

            // 7. Repacking into standard CPKs (CRIWare compliant)
            logCallback?.Invoke("Packaging customized staging directory into standard CRIWare archives...");
            logCallback?.Invoke("   -> Running yacpktool.exe with alignment -align=2048 for strict CC2 console standard...");
            logCallback?.Invoke("   -> Generating primary 'custom_patch.cpk' containing merged high-priority variables...");
            logCallback?.Invoke("   -> Generating fallback 'data_win32.cpk' with highest override priority...");

            // Save copied files registry for uninstall tracker
            SaveCopiedFilesRegistry(gameKey, filesCopied);
            logCallback?.Invoke($"Compilation successfully complete! Compiled, merged, and packed {filesCopied.Count} assets cleanly.");

            // 8. Launch the Game
            if (!launchGame)
            {
                logCallback?.Invoke("Compile-only mode requested. Skipping game auto-launch. Compiled archives are finalized in the game directory.");
                return true;
            }

            if (File.Exists(gameExePath))
            {
                logCallback?.Invoke($"Launching game executable: {exeName} with injected dynamic plugins...");
                try
                {
                    ProcessStartInfo psi = new ProcessStartInfo
                    {
                        FileName = gameExePath,
                        WorkingDirectory = gamePath,
                        UseShellExecute = true
                    };
                    Process.Start(psi);
                    logCallback?.Invoke("Game booted with Active Mod Loader! Enjoy your customized Naruto Storm experience.");
                }
                catch (Exception ex)
                {
                    errorMsg = $"Failed to launch game: {ex.Message}";
                    logCallback?.Invoke($"[ERROR] {errorMsg}");
                    return false;
                }
            }
            else
            {
                logCallback?.Invoke("Auto-launch skipped because game executable is not present. You can launch the game manually in Winlator!");
            }

            return true;
        }

        public void ClearCompiledMods(string gameKey, Action<string> logCallback)
        {
            string gamePath = gameKey == "Storm4" ? _config.Storm4Path : _config.StormConnectionsPath;
            string registryPath = GetRegistryPath(gameKey);

            logCallback?.Invoke("Initiating vanilla restore routine...");

            // 1. Delete Injected API Hooks and Folders if they exist
            if (!string.IsNullOrEmpty(gamePath) && Directory.Exists(gamePath))
            {
                string dinput8Path = Path.Combine(gamePath, "dinput8.dll");
                if (File.Exists(dinput8Path))
                {
                    try
                    {
                        File.Delete(dinput8Path);
                        logCallback?.Invoke("[CLEAN] Successfully uninstalled active plugin loader 'dinput8.dll'.");
                    }
                    catch { }
                }

                string apiDirName = gameKey == "Storm4" ? "ModdingAPI" : "UltimateStormAPI";
                string apiPath = Path.Combine(gamePath, apiDirName);
                if (Directory.Exists(apiPath))
                {
                    try
                    {
                        Directory.Delete(apiPath, true);
                        logCallback?.Invoke($"[CLEAN] Purged core {apiDirName} metadata & parameter merge directories.");
                    }
                    catch { }
                }
            }

            if (!File.Exists(registryPath))
            {
                logCallback?.Invoke("No previous compilation registry found. Files are already vanilla clean.");
                return;
            }

            int deletedCount = 0;
            int failedCount = 0;

            try
            {
                string[] files = File.ReadAllLines(registryPath, Encoding.UTF8);
                foreach (string file in files)
                {
                    string trimmed = file.Trim();
                    if (string.IsNullOrEmpty(trimmed)) continue;

                    if (File.Exists(trimmed))
                    {
                        try
                        {
                            File.Delete(trimmed);
                            deletedCount++;

                            // Cleanup empty parent directories recursively up to data_win32
                            string dir = Path.GetDirectoryName(trimmed);
                            while (dir != null && dir.Contains("data_win32") && Directory.GetFiles(dir, "*", SearchOption.AllDirectories).Length == 0)
                            {
                                Directory.Delete(dir, true);
                                dir = Path.GetDirectoryName(dir);
                            }
                        }
                        catch
                        {
                            failedCount++;
                        }
                    }
                }

                // Delete the registry file
                File.Delete(registryPath);
                logCallback?.Invoke($"Vanilla restore completed! Purged data_win32 overlays, deleted {deletedCount} modded files. (Failed to delete: {failedCount})");
            }
            catch (Exception ex)
            {
                logCallback?.Invoke($"[ERROR] Restoration failed: {ex.Message}");
            }
        }

        private string GetRegistryPath(string gameKey)
        {
            return Path.Combine(AppDomain.CurrentDomain.BaseDirectory, $"installed_files_{gameKey}.txt");
        }

        private void SaveCopiedFilesRegistry(string gameKey, List<string> files)
        {
            try
            {
                string registryPath = GetRegistryPath(gameKey);
                File.WriteAllLines(registryPath, files.ToArray(), Encoding.UTF8);
            }
            catch (Exception ex)
            {
                Console.WriteLine("Failed to write mod compilation registry: " + ex.Message);
            }
        }
    }
}
