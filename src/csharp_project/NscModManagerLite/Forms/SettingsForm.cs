using System;
using System.IO;
using System.Windows.Forms;
using NscModManagerLite.Core;

namespace NscModManagerLite.Forms
{
    public partial class SettingsForm : Form
    {
        private readonly ConfigManager _config;

        public SettingsForm(ConfigManager config)
        {
            InitializeComponent();
            _config = config;
            LoadConfigValues();
        }

        private void LoadConfigValues()
        {
            txtStorm4.Text = _config.Storm4Path;
            txtStormConnections.Text = _config.StormConnectionsPath;
            txtModStorage.Text = _config.ModStoragePath;
            
            if (_config.DpiAwareMode == "System")
                rbDpiSystem.Checked = true;
            else
                rbDpiNone.Checked = true;
        }

        private void btnBrowseStorm4_Click(object sender, EventArgs e)
        {
            using (var fbd = new FolderBrowserDialog())
            {
                fbd.Description = "Select NARUTO SHIPPUDEN: Ultimate Ninja STORM 4 Root Folder";
                fbd.ShowNewFolderButton = false;
                
                if (!string.IsNullOrEmpty(txtStorm4.Text) && Directory.Exists(txtStorm4.Text))
                {
                    fbd.SelectedPath = txtStorm4.Text;
                }

                if (fbd.ShowDialog(this) == DialogResult.OK)
                {
                    txtStorm4.Text = fbd.SelectedPath;
                }
            }
        }

        private void btnBrowseStormConnections_Click(object sender, EventArgs e)
        {
            using (var fbd = new FolderBrowserDialog())
            {
                fbd.Description = "Select NARUTO X BORUTO Ultimate Ninja STORM CONNECTIONS Root Folder";
                fbd.ShowNewFolderButton = false;

                if (!string.IsNullOrEmpty(txtStormConnections.Text) && Directory.Exists(txtStormConnections.Text))
                {
                    fbd.SelectedPath = txtStormConnections.Text;
                }

                if (fbd.ShowDialog(this) == DialogResult.OK)
                {
                    txtStormConnections.Text = fbd.SelectedPath;
                }
            }
        }

        private void btnBrowseModStorage_Click(object sender, EventArgs e)
        {
            using (var fbd = new FolderBrowserDialog())
            {
                fbd.Description = "Select Folder to Store Your Mods";
                fbd.ShowNewFolderButton = true;

                if (!string.IsNullOrEmpty(txtModStorage.Text) && Directory.Exists(txtModStorage.Text))
                {
                    fbd.SelectedPath = txtModStorage.Text;
                }

                if (fbd.ShowDialog(this) == DialogResult.OK)
                {
                    txtModStorage.Text = fbd.SelectedPath;
                }
            }
        }

        private void btnSave_Click(object sender, EventArgs e)
        {
            _config.Storm4Path = txtStorm4.Text.Trim();
            _config.StormConnectionsPath = txtStormConnections.Text.Trim();
            _config.ModStoragePath = txtModStorage.Text.Trim();
            _config.DpiAwareMode = rbDpiSystem.Checked ? "System" : "None";
            
            _config.Save();
            this.DialogResult = DialogResult.OK;
            this.Close();
        }

        private void btnCancel_Click(object sender, EventArgs e)
        {
            this.DialogResult = DialogResult.Cancel;
            this.Close();
        }
    }
}
