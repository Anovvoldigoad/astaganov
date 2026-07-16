namespace NscModManagerLite.Forms
{
    partial class SettingsForm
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
            this.lblStorm4 = new System.Windows.Forms.Label();
            this.txtStorm4 = new System.Windows.Forms.TextBox();
            this.btnBrowseStorm4 = new System.Windows.Forms.Button();
            this.lblStormConnections = new System.Windows.Forms.Label();
            this.txtStormConnections = new System.Windows.Forms.TextBox();
            this.btnBrowseStormConnections = new System.Windows.Forms.Button();
            this.lblModStorage = new System.Windows.Forms.Label();
            this.txtModStorage = new System.Windows.Forms.TextBox();
            this.btnBrowseModStorage = new System.Windows.Forms.Button();
            this.grpGeneral = new System.Windows.Forms.GroupBox();
            this.lblDpiDesc = new System.Windows.Forms.Label();
            this.rbDpiNone = new System.Windows.Forms.RadioButton();
            this.rbDpiSystem = new System.Windows.Forms.RadioButton();
            this.lblDpiTitle = new System.Windows.Forms.Label();
            this.btnSave = new System.Windows.Forms.Button();
            this.btnCancel = new System.Windows.Forms.Button();
            this.grpPaths = new System.Windows.Forms.GroupBox();
            this.grpGeneral.SuspendLayout();
            this.grpPaths.SuspendLayout();
            this.SuspendLayout();
            // 
            // lblStorm4
            // 
            this.lblStorm4.AutoSize = true;
            this.lblStorm4.Location = new System.Drawing.Point(12, 27);
            this.lblStorm4.Name = "lblStorm4";
            this.lblStorm4.Size = new System.Drawing.Size(126, 15);
            this.lblStorm4.TabIndex = 0;
            this.lblStorm4.Text = "Storm 4 Root Folder:";
            // 
            // txtStorm4
            // 
            this.txtStorm4.Location = new System.Drawing.Point(15, 45);
            this.txtStorm4.Name = "txtStorm4";
            this.txtStorm4.Size = new System.Drawing.Size(332, 23);
            this.txtStorm4.TabIndex = 1;
            // 
            // btnBrowseStorm4
            // 
            this.btnBrowseStorm4.Location = new System.Drawing.Point(353, 44);
            this.btnBrowseStorm4.Name = "btnBrowseStorm4";
            this.btnBrowseStorm4.Size = new System.Drawing.Size(75, 25);
            this.btnBrowseStorm4.TabIndex = 2;
            this.btnBrowseStorm4.Text = "Browse...";
            this.btnBrowseStorm4.UseVisualStyleBackColor = true;
            this.btnBrowseStorm4.Click += new System.EventHandler(this.btnBrowseStorm4_Click);
            // 
            // lblStormConnections
            // 
            this.lblStormConnections.AutoSize = true;
            this.lblStormConnections.Location = new System.Drawing.Point(12, 81);
            this.lblStormConnections.Name = "lblStormConnections";
            this.lblStormConnections.Size = new System.Drawing.Size(182, 15);
            this.lblStormConnections.TabIndex = 3;
            this.lblStormConnections.Text = "Storm Connections Root Folder:";
            // 
            // txtStormConnections
            // 
            this.txtStormConnections.Location = new System.Drawing.Point(15, 99);
            this.txtStormConnections.Name = "txtStormConnections";
            this.txtStormConnections.Size = new System.Drawing.Size(332, 23);
            this.txtStormConnections.TabIndex = 4;
            // 
            // btnBrowseStormConnections
            // 
            this.btnBrowseStormConnections.Location = new System.Drawing.Point(353, 98);
            this.btnBrowseStormConnections.Name = "btnBrowseStormConnections";
            this.btnBrowseStormConnections.Size = new System.Drawing.Size(75, 25);
            this.btnBrowseStormConnections.TabIndex = 5;
            this.btnBrowseStormConnections.Text = "Browse...";
            this.btnBrowseStormConnections.UseVisualStyleBackColor = true;
            this.btnBrowseStormConnections.Click += new System.EventHandler(this.btnBrowseStormConnections_Click);
            // 
            // lblModStorage
            // 
            this.lblModStorage.AutoSize = true;
            this.lblModStorage.Location = new System.Drawing.Point(12, 137);
            this.lblModStorage.Name = "lblModStorage";
            this.lblModStorage.Size = new System.Drawing.Size(121, 15);
            this.lblModStorage.TabIndex = 6;
            this.lblModStorage.Text = "Custom Mods Storage:";
            // 
            // txtModStorage
            // 
            this.txtModStorage.Location = new System.Drawing.Point(15, 155);
            this.txtModStorage.Name = "txtModStorage";
            this.txtModStorage.Size = new System.Drawing.Size(332, 23);
            this.txtModStorage.TabIndex = 7;
            // 
            // btnBrowseModStorage
            // 
            this.btnBrowseModStorage.Location = new System.Drawing.Point(353, 154);
            this.btnBrowseModStorage.Name = "btnBrowseModStorage";
            this.btnBrowseModStorage.Size = new System.Drawing.Size(75, 25);
            this.btnBrowseModStorage.TabIndex = 8;
            this.btnBrowseModStorage.Text = "Browse...";
            this.btnBrowseModStorage.UseVisualStyleBackColor = true;
            this.btnBrowseModStorage.Click += new System.EventHandler(this.btnBrowseModStorage_Click);
            // 
            // grpGeneral
            // 
            this.grpGeneral.Controls.Add(this.lblDpiDesc);
            this.grpGeneral.Controls.Add(this.rbDpiNone);
            this.grpGeneral.Controls.Add(this.rbDpiSystem);
            this.grpGeneral.Controls.Add(this.lblDpiTitle);
            this.grpGeneral.Location = new System.Drawing.Point(12, 218);
            this.grpGeneral.Name = "grpGeneral";
            this.grpGeneral.Size = new System.Drawing.Size(440, 114);
            this.grpGeneral.TabIndex = 9;
            this.grpGeneral.TabStop = false;
            this.grpGeneral.Text = "General / Compatibility Settings";
            // 
            // lblDpiDesc
            // 
            this.lblDpiDesc.ForeColor = System.Drawing.Color.Gray;
            this.lblDpiDesc.Location = new System.Drawing.Point(12, 69);
            this.lblDpiDesc.Name = "lblDpiDesc";
            this.lblDpiDesc.Size = new System.Drawing.Size(416, 34);
            this.lblDpiDesc.TabIndex = 3;
            this.lblDpiDesc.Text = "Warning: Per-Monitor V2 is disabled by default because it causes UI crashes or text scaling issues in many Wine/Winlator container builds.";
            // 
            // rbDpiNone
            // 
            this.rbDpiNone.AutoSize = true;
            this.rbDpiNone.Location = new System.Drawing.Point(143, 44);
            this.rbDpiNone.Name = "rbDpiNone";
            this.rbDpiNone.Size = new System.Drawing.Size(127, 19);
            this.rbDpiNone.TabIndex = 2;
            this.rbDpiNone.TabStop = true;
            this.rbDpiNone.Text = "No DPI Awareness";
            this.rbDpiNone.UseVisualStyleBackColor = true;
            // 
            // rbDpiSystem
            // 
            this.rbDpiSystem.AutoSize = true;
            this.rbDpiSystem.Checked = true;
            this.rbDpiSystem.Location = new System.Drawing.Point(15, 44);
            this.rbDpiSystem.Name = "rbDpiSystem";
            this.rbDpiSystem.Size = new System.Drawing.Size(113, 19);
            this.rbDpiSystem.TabIndex = 1;
            this.rbDpiSystem.TabStop = true;
            this.rbDpiSystem.Text = "System-Defined";
            this.rbDpiSystem.UseVisualStyleBackColor = true;
            // 
            // lblDpiTitle
            // 
            this.lblDpiTitle.AutoSize = true;
            this.lblDpiTitle.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
            this.lblDpiTitle.Location = new System.Drawing.Point(12, 23);
            this.lblDpiTitle.Name = "lblDpiTitle";
            this.lblDpiTitle.Size = new System.Drawing.Size(128, 15);
            this.lblDpiTitle.TabIndex = 0;
            this.lblDpiTitle.Text = "DPI Awareness Mode:";
            // 
            // btnSave
            // 
            this.btnSave.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(220)))), ((int)(((byte)(53)))), ((int)(((byte)(69)))));
            this.btnSave.FlatAppearance.BorderSize = 0;
            this.btnSave.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnSave.ForeColor = System.Drawing.Color.White;
            this.btnSave.Location = new System.Drawing.Point(296, 345);
            this.btnSave.Name = "btnSave";
            this.btnSave.Size = new System.Drawing.Size(75, 25);
            this.btnSave.TabIndex = 10;
            this.btnSave.Text = "Save";
            this.btnSave.UseVisualStyleBackColor = false;
            this.btnSave.Click += new System.EventHandler(this.btnSave_Click);
            // 
            // btnCancel
            // 
            this.btnCancel.BackColor = System.Drawing.Color.FromArgb(((int)(((byte)(240)))), ((int)(((byte)(240)))), ((int)(((byte)(240)))));
            this.btnCancel.FlatAppearance.BorderColor = System.Drawing.Color.Silver;
            this.btnCancel.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
            this.btnCancel.Location = new System.Drawing.Point(377, 345);
            this.btnCancel.Name = "btnCancel";
            this.btnCancel.Size = new System.Drawing.Size(75, 25);
            this.btnCancel.TabIndex = 11;
            this.btnCancel.Text = "Cancel";
            this.btnCancel.UseVisualStyleBackColor = false;
            this.btnCancel.Click += new System.EventHandler(this.btnCancel_Click);
            // 
            // grpPaths
            // 
            this.grpPaths.Controls.Add(this.lblStorm4);
            this.grpPaths.Controls.Add(this.txtStorm4);
            this.grpPaths.Controls.Add(this.btnBrowseStorm4);
            this.grpPaths.Controls.Add(this.lblStormConnections);
            this.grpPaths.Controls.Add(this.txtStormConnections);
            this.grpPaths.Controls.Add(this.btnBrowseModStorage);
            this.grpPaths.Controls.Add(this.btnBrowseStormConnections);
            this.grpPaths.Controls.Add(this.txtModStorage);
            this.grpPaths.Controls.Add(this.lblModStorage);
            this.grpPaths.Location = new System.Drawing.Point(12, 12);
            this.grpPaths.Name = "grpPaths";
            this.grpPaths.Size = new System.Drawing.Size(440, 200);
            this.grpPaths.TabIndex = 12;
            this.grpPaths.TabStop = false;
            this.grpPaths.Text = "Game Directory Paths";
            // 
            // SettingsForm
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.BackColor = System.Drawing.Color.White;
            this.ClientSize = new System.Drawing.Size(464, 382);
            this.Controls.Add(this.grpPaths);
            this.Controls.Add(this.btnCancel);
            this.Controls.Add(this.btnSave);
            this.Controls.Add(this.grpGeneral);
            this.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, ((byte)(0)));
            this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedDialog;
            this.MaximizeBox = false;
            this.MinimizeBox = false;
            this.Name = "SettingsForm";
            this.ShowIcon = false;
            this.ShowInTaskbar = false;
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterParent;
            this.Text = "Configuration Settings - NSC Mod Manager Lite";
            this.grpGeneral.ResumeLayout(false);
            this.grpGeneral.PerformLayout();
            this.grpPaths.ResumeLayout(false);
            this.grpPaths.PerformLayout();
            this.ResumeLayout(false);

        }

        #endregion

        private System.Windows.Forms.Label lblStorm4;
        private System.Windows.Forms.TextBox txtStorm4;
        private System.Windows.Forms.Button btnBrowseStorm4;
        private System.Windows.Forms.Label lblStormConnections;
        private System.Windows.Forms.TextBox txtStormConnections;
        private System.Windows.Forms.Button btnBrowseStormConnections;
        private System.Windows.Forms.Label lblModStorage;
        private System.Windows.Forms.TextBox txtModStorage;
        private System.Windows.Forms.Button btnBrowseModStorage;
        private System.Windows.Forms.GroupBox grpGeneral;
        private System.Windows.Forms.RadioButton rbDpiNone;
        private System.Windows.Forms.RadioButton rbDpiSystem;
        private System.Windows.Forms.Label lblDpiTitle;
        private System.Windows.Forms.Label lblDpiDesc;
        private System.Windows.Forms.Button btnSave;
        private System.Windows.Forms.Button btnCancel;
        private System.Windows.Forms.GroupBox grpPaths;
    }
}
