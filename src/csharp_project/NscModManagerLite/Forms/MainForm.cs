using System;
using System.Collections.Generic;
using System.IO;
using System.Windows.Forms;
using NscModManagerLite.Core;

namespace NscModManagerLite.Forms
{
    public partial class MainForm : Form
    {
        private readonly ConfigManager _config;
        private readonly ModInstaller _installer;
        private readonly ModCompiler _compiler;
        private readonly UpdateChecker _updater;

        private List<string> _installedMods = new List<string>();
        private string ActiveGameKey => tabGames.SelectedIndex == 0 ? "Storm4" : "StormConnections";

        public MainForm()
        {
            InitializeComponent();
            _config = new ConfigManager();
            _installer = new ModInstaller(_config);
            _compiler = new ModCompiler(_config);
            
            // Set up update URL - in production this points to our Express api
            _updater = new UpdateChecker();

            // Set up drag and drop
            this.AllowDrop = true;
            this.DragEnter += MainForm_DragEnter;
            this.DragDrop += MainForm_DragDrop;
        }

        private void MainForm_Load(object sender, EventArgs e)
        {
            // Set index based on active game saved
            tabGames.SelectedIndex = _config.ActiveGame;
            
            Log("=== NSC Mod Manager Lite Booted ===");
            Log("Ready for Wine/Winlator execution. Flat GDI styles applied.");
            
            RefreshModList();
            RefreshRosterList();

            // Auto check updates in background safely without async/await Tasks
            bwUpdates.RunWorkerAsync();
        }

        private void tabGames_SelectedIndexChanged(object sender, EventArgs e)
        {
            _config.ActiveGame = tabGames.SelectedIndex;
            _config.Save();
            
            Log($"Switched target game to: {ActiveGameKey}");
            RefreshModList();
            RefreshRosterList();
        }

        #region Logs
        private void Log(string message)
        {
            if (txtLog.InvokeRequired)
            {
                txtLog.Invoke(new Action<string>(Log), message);
                return;
            }

            string timestamp = DateTime.Now.ToString("HH:mm:ss");
            txtLog.AppendText($"[{timestamp}] {message}{Environment.NewLine}");
            txtLog.SelectionStart = txtLog.TextLength;
            txtLog.ScrollToCaret();
        }
        #endregion

        #region Mod List Management
        private void RefreshModList()
        {
            lstMods.Items.Clear();
            _installedMods.Clear();

            string gameModDir = Path.Combine(_config.ModStoragePath, ActiveGameKey);
            if (!Directory.Exists(gameModDir))
            {
                Directory.CreateDirectory(gameModDir);
                return;
            }

            string[] subdirs = Directory.GetDirectories(gameModDir);
            foreach (var dir in subdirs)
            {
                string modName = Path.GetFileName(dir);
                _installedMods.Add(dir);

                // Try to read metadata version
                string version = "1.0.0";
                string manifestPath = Path.Combine(dir, "manifest.json");
                if (File.Exists(manifestPath))
                {
                    try
                    {
                        string[] lines = File.ReadAllLines(manifestPath);
                        foreach (var line in lines)
                        {
                            if (line.Trim().StartsWith("\"Version\"", StringComparison.OrdinalIgnoreCase))
                            {
                                int colonIdx = line.IndexOf(':');
                                version = line.Substring(colonIdx + 1).Trim(' ', '"', ',');
                                break;
                            }
                        }
                    }
                    catch { }
                }

                ListViewItem item = new ListViewItem(modName);
                item.SubItems.Add(version);
                item.SubItems.Add(dir);
                item.Checked = true; // Enabled by default
                lstMods.Items.Add(item);
            }

            Log($"Loaded {_installedMods.Count} mods for {ActiveGameKey}.");
        }
        #endregion

        #region Roster Editor
        private void RefreshRosterList()
        {
            lstRoster.Items.Clear();
            
            // Default rosters for Naruto games
            string[] characters;
            if (ActiveGameKey == "Storm4")
            {
                characters = new[]
                {
                    "Naruto (Sage of Six Paths)", "Sasuke (Rinne Sharingan)", "Sakura (Great Ninja War)",
                    "Kakashi (Double Mangekyo)", "Obito (Ten-Tails Jinchuriki)", "Madara (Reanimation Release)",
                    "Hashirama (Reanimation)", "Minato (Reanimation)", "Boruto (Genin)", "Sarada (Genin)"
                };
            }
            else // Storm Connections
            {
                characters = new[]
                {
                    "Naruto (Baryon Mode)", "Sasuke (Supporting Kage)", "Boruto (Karma)", "Kawaki (Karma)",
                    "Jigen", "Indra Otsutsuki", "Asura Otsutsuki", "Koji Kashin", "Boro", "Delta",
                    "Minato (Reanimation)", "Madara (Six Paths)", "Hashirama (Sage Mode)"
                };
            }

            foreach (var charName in characters)
            {
                lstRoster.Items.Add(charName, true); // Active by default
            }
        }
        #endregion

        #region Mod Installation
        private void btnInstallMod_Click(object sender, EventArgs e)
        {
            using (var ofd = new OpenFileDialog())
            {
                ofd.Filter = "NSC Mod Packages (*.nscmod;*.nscpkg;*.zip)|*.nscmod;*.nscpkg;*.zip|All Files (*.*)|*.*";
                ofd.Title = "Select Mod Archive to Install";
                
                if (ofd.ShowDialog(this) == DialogResult.OK)
                {
                    InstallModFile(ofd.FileName);
                }
            }
        }

        private void InstallModFile(string filePath)
        {
            progressBar.Value = 10;
            try
            {
                string installedPath = _installer.InstallMod(filePath, ActiveGameKey, Log);
                progressBar.Value = 100;
                RefreshModList();
            }
            catch (Exception ex)
            {
                progressBar.Value = 0;
                MessageBox.Show(this, $"Failed to install mod:\n{ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Log($"[ERROR] Mod installation failed: {ex.Message}");
            }
        }

        // Drag & Drop
        private void MainForm_DragEnter(object sender, DragEventArgs e)
        {
            if (e.Data.GetDataPresent(DataFormats.FileDrop))
            {
                e.Effect = DragDropEffects.Copy;
            }
        }

        private void MainForm_DragDrop(object sender, DragEventArgs e)
        {
            string[] files = (string[])e.Data.GetData(DataFormats.FileDrop);
            if (files != null && files.Length > 0)
            {
                foreach (string file in files)
                {
                    InstallModFile(file);
                }
            }
        }
        #endregion

        #region Compilation & Launching
        private void btnCompile_Click(object sender, EventArgs e)
        {
            progressBar.Value = 10;
            Log("Preparing compilation list...");

            List<string> activeMods = new List<string>();
            foreach (ListViewItem item in lstMods.Items)
            {
                if (item.Checked)
                {
                    activeMods.Add(item.SubItems[2].Text);
                }
            }

            progressBar.Value = 30;
            Log($"Compilation queue contains {activeMods.Count} active mods.");

            // Compile & Run
            string error;
            bool success = _compiler.CompileAndLaunch(ActiveGameKey, activeMods, Log, out error);
            
            if (success)
            {
                progressBar.Value = 100;
                Log("Compilation completed and game started successfully!");
            }
            else
            {
                progressBar.Value = 0;
                MessageBox.Show(this, $"Compilation or game launch failed:\n{error}", "Compilation Failed", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void btnClear_Click(object sender, EventArgs e)
        {
            if (MessageBox.Show(this, "Are you sure you want to clean all installed mods and restore the game to its clean, vanilla state?", "Confirm Vanilla Restore", MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes)
            {
                progressBar.Value = 20;
                _compiler.ClearCompiledMods(ActiveGameKey, Log);
                progressBar.Value = 100;
                MessageBox.Show(this, "Vanilla state successfully restored!", "Restore Complete", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
        }
        #endregion

        #region Top Menu Actions
        private void btnSettings_Click(object sender, EventArgs e)
        {
            using (var settings = new SettingsForm(_config))
            {
                if (settings.ShowDialog(this) == DialogResult.OK)
                {
                    Log("Settings updated successfully.");
                    RefreshModList();
                }
            }
        }

        private void btnAbout_Click(object sender, EventArgs e)
        {
            using (var about = new AboutForm())
            {
                about.ShowDialog(this);
            }
        }
        #endregion

        #region Load Order Tweaking
        private void btnMoveUp_Click(object sender, EventArgs e)
        {
            if (lstMods.SelectedItems.Count == 0) return;
            ListViewItem item = lstMods.SelectedItems[0];
            int idx = item.Index;
            if (idx == 0) return; // Already at top

            lstMods.Items.RemoveAt(idx);
            lstMods.Items.Insert(idx - 1, item);
            item.Selected = true;
            Log($"Moved mod '{item.Text}' UP in load order.");
        }

        private void btnMoveDown_Click(object sender, EventArgs e)
        {
            if (lstMods.SelectedItems.Count == 0) return;
            ListViewItem item = lstMods.SelectedItems[0];
            int idx = item.Index;
            if (idx == lstMods.Items.Count - 1) return; // Already at bottom

            lstMods.Items.RemoveAt(idx);
            lstMods.Items.Insert(idx + 1, item);
            item.Selected = true;
            Log($"Moved mod '{item.Text}' DOWN in load order.");
        }
        #endregion

        #region Background Worker for Update Checks
        private void bwUpdates_DoWork(object sender, System.ComponentModel.DoWorkEventArgs e)
        {
            e.Result = _updater.CheckForUpdates();
        }

        private void bwUpdates_RunWorkerCompleted(object sender, System.ComponentModel.RunWorkerCompletedEventArgs e)
        {
            var info = e.Result as UpdateInfo;
            if (info != null && info.HasUpdate)
            {
                Log($"[UPDATE] Version {info.NewVersion} is available! Download: {info.DownloadUrl}");
                lblUpdateNotify.Text = $"⭐ Update Available: v{info.NewVersion}! Click here to update.";
                pnlUpdateNotify.Visible = true;
            }
        }

        private void lblUpdateNotify_Click(object sender, EventArgs e)
        {
            try
            {
                System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
                {
                    FileName = "https://github.com/your-username/nsc-mod-manager-lite",
                    UseShellExecute = true
                });
            }
            catch { }
        }
        #endregion
    }
}
