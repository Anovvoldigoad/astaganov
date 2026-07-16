namespace NscModManagerLite.Forms
{
    partial class MainForm
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        private void InitializeComponent()
        {
            this.tabGames = new System.Windows.Forms.TabControl();
            this.tabStorm4 = new System.Windows.Forms.TabPage();
            this.tabStormStormConnections = new System.Windows.Forms.TabPage();
            this.lstMods = new System.Windows.Forms.ListView();
            this.colName = ((System.Windows.Forms.ColumnHeader)(new System.Windows.Forms.ColumnHeader()));
            this.colVersion = ((System.Windows.Forms.ColumnHeader)(new System.Windows.Forms.ColumnHeader()));
            this.colPath = ((System.Windows.Forms.ColumnHeader)(new System.Windows.Forms.ColumnHeader()));
            this.grpMods = new System.Windows.Forms.GroupBox();
            this.btnMoveDown = new System.Windows.Forms.Button();
            this.btnMoveUp = new System.Windows.Forms.Button();
            this.btnInstallMod = new System.Windows.Forms.Button();
            this.grpRoster = new System.Windows.Forms.GroupBox();
            this.lstRoster = new System.Windows.Forms.CheckedListBox();
            this.txtLog = new System.Windows.Forms.TextBox();
            this.grpLog = new System.Windows.Forms.GroupBox();
            this.btnCompile = new System.Windows.Forms.Button();
            this.btnClear = new System.Windows.Forms.Button();
            this.btnSettings = new System.Windows.Forms.Button();
            this.btnAbout = new System.Windows.Forms.Button();
            this.progressBar = new System.Windows.Forms.ProgressBar();
            this.pnlUpdateNotify = new System.Windows.Forms.Panel();
            this.lblUpdateNotify = new System.Windows.Forms.Label();
            this.bwUpdates = new System.ComponentModel.BackgroundWorker();
            this.tabGames.SuspendLayout();
            this.grpMods.SuspendLayout();
            this.grpRoster.SuspendLayout();
            this.grpLog.SuspendLayout();
            this.pnlUpdateNotify.SuspendLayout();
            this.SuspendLayout();
            // 
            // tabGames
            // 
            this.tabGames.Controls.Add(this.tabStormStormConnections);
            this.tabGames.Controls.Add(this.tabStorm4);
            this.tabGames.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.tabGames.Location = new System.Drawing.Point(12, 53);
            this.tabGames.Name = "tabGames";
            this.tabGames.SelectedIndex = 0;
            this.tabGames.Size = new System.Drawing.Size(760, 28);
            this.tabGames.TabIndex = 0;
            this.tabGames.SelectedIndexChanged += new System.EventHandler(this.tabGames_SelectedIndexChanged);
            // 
            // tabStormStormConnections
            // 
            this.tabStormStormConnections.Location = new System.Drawing.Point(4, 26);
            this.tabStormStormConnections.Name = "tabStormStormConnections";
            this.tabStormStormConnections.Size = new System.Drawing.Size(752, 0);
            this.tabStormStormConnections.TabIndex = 1;
            this.tabStormStormConnections.Text = "Storm Connections Manager";
            this.tabStormStormConnections.UseVisualStyleBackColor = true;
            // 
            // tabStorm4
            // 
            this.tabStorm4.Location = new System.Drawing.Point(4, 26);
            this.tabStorm4.Name = "tabStorm4";
            this.tabStorm4.Size = new System.Drawing.Size(752, 0);
            this.tabStorm4.TabIndex = 0;
            this.tabStorm4.Text = "Storm 4 Manager";
            this.tabStorm4.UseVisualStyleBackColor = true;
            // 
            // lstMods
            // 
            this.lstMods.CheckBoxes = true;
            this.lstMods.Columns.AddRange(new System.Windows.Forms.ColumnHeader[] {
            this.colName,
            this.colVersion,
            this.colPath});
            this.lstMods.FullRowSelect = true;
            this.lstMods.GridLines = true;
            this.lstMods.HideSelection = false;
            this.lstMods.Location = new System.Drawing.Point(12, 22);
            this.lstMods.MultiSelect = false;
            this.lstMods.Name = "lstMods";
            this.lstMods.Size = new System.Drawing.Size(434, 252);
            this.lstMods.TabIndex = 1;
            this.lstMods.UseCompatibleStateImageBehavior = false;
            this.lstMods.View = System.Windows.Forms.View.Details;
            // 
            // colName
            // 
            this.colName.Text = "Mod Title";
            this.colName.Width = 200;
            // 
            // colVersion
            // 
            this.colVersion.Text = "Version";
            this.colVersion.Width = 65;
            // 
            // colPath
            // 
            this.colPath.Text = "Installation Path";
            this.colPath.Width = 165;
            // 
            // grpMods
            // 
            this.grpMods.Controls.Add(this.btnMoveDown);
            this.grpMods.Controls.Add(this.btnMoveUp);
            this.grpMods.Controls.Add(this.btnInstallMod);
            this.grpMods.Controls.Add(this.lstMods);
            this.grpMods.Location = new System.Drawing.Point(12, 87);
            this.grpMods.Name = "grpMods";
            this.grpMods.Size = new System.Drawing.Size(515, 283);
            this.grpMods.TabIndex = 2;
            this.grpMods.TabStop = false;
            this.grpMods.Text = "Installed Mods List (Manage Load Order & State)";
            // 
            // btnMoveDown
            // 
            this.btnMoveDown.Location = new System.Drawing.Point(452, 102);
            this.btnMoveDown.Name = "btnMoveDown";
            this.btnMoveDown.Size = new System.Drawing.Size(51, 35);
            this.btnMoveDown.TabIndex = 4;
            this.btnMoveDown.Text = "▼ DN";
            this.btnMoveDown.UseVisualStyleBackColor = true;
            this.btnMoveDown.Click += new System.EventHandler(this.btnMoveDown_Click);
            // 
            // btnMoveUp
            // 
            this.btnMoveUp.Location = new System.Drawing.Point(452, 61);
            this.btnMoveUp.Name = "btnMoveUp";
            this.btnMoveUp.Size = new System.Drawing.Size(51, 35);
            this.btnMoveUp.TabIndex = 3;
            this.btnMoveUp.Text = "▲ UP";
            this.btnMoveUp.UseVisualStyleBackColor = true;
            this.btnMoveUp.Click += new System.EventHandler(this.btnMoveUp_Click);
            // 
            // btnInstallMod
            // 
            this.btnInstallMod.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(245)))), ((int)(((byte)(245)))), ((int)(((byte)(245)))));
            this.btnInstallMod.Location = new System.Drawing.Point(452, 22);
            this.btnInstallMod.Name = "btnInstallMod";
            this.btnInstallMod.Size = new System.Drawing.Size(51, 33);
            this.btnInstallMod.TabIndex = 2;
            this.btnInstallMod.Text = "+ Add";
            this.btnInstallMod.UseVisualStyleBackColor = false;
            this.btnInstallMod.Click += new System.EventHandler(this.btnInstallMod_Click);
            // 
            // grpRoster
            // 
            this.grpRoster.Controls.Add(this.lstRoster);
            this.grpRoster.Location = new System.Drawing.Point(533, 87);
            this.grpRoster.Name = "grpRoster";
            this.grpRoster.Size = new System.Drawing.Size(239, 283);
            this.grpRoster.TabIndex = 3;
            this.grpRoster.TabStop = false;
            this.grpRoster.Text = "Active Character Roster";
            // 
            // lstRoster
            // 
            this.lstRoster.FormattingEnabled = true;
            this.lstRoster.Location = new System.Drawing.Point(11, 22);
            this.lstRoster.Name = "lstRoster";
            this.lstRoster.Size = new System.Drawing.Size(217, 244);
            this.lstRoster.TabIndex = 0;
            // 
            // txtLog
            // 
            this.txtLog.BackColor = System.Drawing.Color.Black;
            this.txtLog.Font = new System.Drawing.Font("Consolas", 8.25F);
            this.txtLog.ForeColor = System.Drawing.Color.Lime;
            this.txtLog.Location = new System.Drawing.Point(12, 20);
            this.txtLog.Multiline = true;
            this.txtLog.Name = "txtLog";
            this.txtLog.ReadOnly = true;
            this.txtLog.ScrollBars = System.Windows.Forms.ScrollBars.Vertical;
            this.txtLog.Size = new System.Drawing.Size(736, 120);
            this.txtLog.TabIndex = 4;
            // 
            // grpLog
            // 
            this.grpLog.Controls.Add(this.txtLog);
            this.grpLog.Location = new System.Drawing.Point(12, 376);
            this.grpLog.Name = "grpLog";
            this.grpLog.Size = new System.Drawing.Size(760, 150);
            this.grpLog.TabIndex = 5;
            this.grpLog.TabStop = false;
            this.grpLog.Text = "System Console Output / Debug Log";
            // 
            // btnCompile
            // 
            this.btnCompile.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(220)))), ((int)(((byte)(53)))), ((int)(((byte)(69)))));
            this.btnCompile.FlatAppearance.BorderSize = 0;
            this.btnCompile.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnCompile.Font = new System.Drawing.Font("Segoe UI", 9.5F, System.Drawing.FontStyle.Bold);
            this.btnCompile.ForeColor = System.Drawing.Color.White;
            this.btnCompile.Location = new System.Drawing.Point(12, 532);
            this.btnCompile.Name = "btnCompile";
            this.btnCompile.Size = new System.Drawing.Size(240, 36);
            this.btnCompile.TabIndex = 6;
            this.btnCompile.Text = "⚡ Compile Mods and Launch Game";
            this.btnCompile.UseVisualStyleBackColor = false;
            this.btnCompile.Click += new System.EventHandler(this.btnCompile_Click);
            // 
            // btnClear
            // 
            this.btnClear.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(240)))), ((int)(((byte)(240)))));
            this.btnClear.FlatAppearance.BorderColor = System.Drawing.Color.Silver;
            this.btnClear.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnClear.Location = new System.Drawing.Point(258, 532);
            this.btnClear.Name = "btnClear";
            this.btnClear.Size = new System.Drawing.Size(120, 36);
            this.btnClear.TabIndex = 7;
            this.btnClear.Text = "🧹 Clear All Mods";
            this.btnClear.UseVisualStyleBackColor = false;
            this.btnClear.Click += new System.EventHandler(this.btnClear_Click);
            // 
            // btnSettings
            // 
            this.btnSettings.Location = new System.Drawing.Point(601, 532);
            this.btnSettings.Name = "btnSettings";
            this.btnSettings.Size = new System.Drawing.Size(80, 36);
            this.btnSettings.TabIndex = 8;
            this.btnSettings.Text = "Settings";
            this.btnSettings.UseVisualStyleBackColor = true;
            this.btnSettings.Click += new System.EventHandler(this.btnSettings_Click);
            // 
            // btnAbout
            // 
            this.btnAbout.Location = new System.Drawing.Point(687, 532);
            this.btnAbout.Name = "btnAbout";
            this.btnAbout.Size = new System.Drawing.Size(85, 36);
            this.btnAbout.TabIndex = 9;
            this.btnAbout.Text = "About";
            this.btnAbout.UseVisualStyleBackColor = true;
            this.btnAbout.Click += new System.EventHandler(this.btnAbout_Click);
            // 
            // progressBar
            // 
            this.progressBar.Location = new System.Drawing.Point(384, 545);
            this.progressBar.Name = "progressBar";
            this.progressBar.Size = new System.Drawing.Size(211, 14);
            this.progressBar.TabIndex = 10;
            // 
            // pnlUpdateNotify
            // 
            this.pnlUpdateNotify.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(255)))), ((int)(((byte)(243)))), ((int)(((byte)(205)))));
            this.pnlUpdateNotify.Controls.Add(this.lblUpdateNotify);
            this.pnlUpdateNotify.Dock = System.Windows.Forms.DockStyle.Top;
            this.pnlUpdateNotify.Location = new System.Drawing.Point(0, 0);
            this.pnlUpdateNotify.Name = "pnlUpdateNotify";
            this.pnlUpdateNotify.Size = new System.Drawing.Size(784, 35);
            this.pnlUpdateNotify.TabIndex = 11;
            this.pnlUpdateNotify.Visible = false;
            // 
            // lblUpdateNotify
            // 
            this.lblUpdateNotify.Cursor = System.Windows.Forms.Cursors.Hand;
            this.lblUpdateNotify.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.lblUpdateNotify.ForeColor = System.Drawing.Color.FromArgb(((int)(((byte)(133)))), ((int)(((byte)(100)))), ((int)(((byte)(4)))));
            this.lblUpdateNotify.Location = new System.Drawing.Point(12, 9);
            this.lblUpdateNotify.Name = "lblUpdateNotify";
            this.lblUpdateNotify.Size = new System.Drawing.Size(760, 18);
            this.lblUpdateNotify.TabIndex = 0;
            this.lblUpdateNotify.Text = "⭐ Update Available: v1.1.0 is online! Click here to open download page.";
            this.lblUpdateNotify.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;
            this.lblUpdateNotify.Click += new System.EventHandler(this.lblUpdateNotify_Click);
            // 
            // bwUpdates
            // 
            this.bwUpdates.DoWork += new System.ComponentModel.DoWorkEventHandler(this.bwUpdates_DoWork);
            this.bwUpdates.RunWorkerCompleted += new System.ComponentModel.RunWorkerCompletedEventHandler(this.bwUpdates_RunWorkerCompleted);
            // 
            // tabGames.TabPages
            // 
            this.tabGames.TabPages.AddRange(new System.Windows.Forms.TabPage[] {
            new System.Windows.Forms.TabPage("Connections"),
            new System.Windows.Forms.TabPage("Storm 4")});
            // 
            // MainForm
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.Color.White;
            this.ClientSize = new System.Drawing.Size(784, 581);
            this.Controls.Add(this.pnlUpdateNotify);
            this.Controls.Add(this.progressBar);
            this.Controls.Add(this.btnAbout);
            this.Controls.Add(this.btnSettings);
            this.Controls.Add(this.btnClear);
            this.Controls.Add(this.btnCompile);
            this.Controls.Add(this.grpLog);
            this.Controls.Add(this.grpRoster);
            this.Controls.Add(this.grpMods);
            this.Controls.Add(this.tabGames);
            this.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, ((byte)(0)));
            this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedSingle;
            this.MaximizeBox = false;
            this.Name = "MainForm";
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
            this.Text = "NSC Mod Manager (Winlator-Compatible Lite Edition)";
            this.Load += new System.EventHandler(this.MainForm_Load);
            this.tabGames.ResumeLayout(false);
            this.grpMods.ResumeLayout(false);
            this.grpRoster.ResumeLayout(false);
            this.grpLog.ResumeLayout(false);
            this.grpLog.PerformLayout();
            this.pnlUpdateNotify.ResumeLayout(false);
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.TabControl tabGames;
        private System.Windows.Forms.TabPage tabStorm4;
        private System.Windows.Forms.TabPage tabStormStormConnections;
        private System.Windows.Forms.ListView lstMods;
        private System.Windows.Forms.ColumnHeader colName;
        private System.Windows.Forms.ColumnHeader colVersion;
        private System.Windows.Forms.ColumnHeader colPath;
        private System.Windows.Forms.GroupBox grpMods;
        private System.Windows.Forms.Button btnInstallMod;
        private System.Windows.Forms.Button btnMoveDown;
        private System.Windows.Forms.Button btnMoveUp;
        private System.Windows.Forms.GroupBox grpRoster;
        private System.Windows.Forms.CheckedListBox lstRoster;
        private System.Windows.Forms.TextBox txtLog;
        private System.Windows.Forms.GroupBox grpLog;
        private System.Windows.Forms.Button btnCompile;
        private System.Windows.Forms.Button btnClear;
        private System.Windows.Forms.Button btnSettings;
        private System.Windows.Forms.Button btnAbout;
        private System.Windows.Forms.ProgressBar progressBar;
        private System.Windows.Forms.Panel pnlUpdateNotify;
        private System.Windows.Forms.Label lblUpdateNotify;
        private System.ComponentModel.BackgroundWorker bwUpdates;
    }
}
