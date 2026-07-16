using System;
using System.Windows.Forms;
using NscModManagerLite.Forms;

namespace NscModManagerLite
{
    static class Program
    {
        /// <summary>
        /// The main entry point for the application.
        /// </summary>
        [STAThread]
        static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            // Set system-level DPI awareness (system-enhanced is most stable in Wine)
            try
            {
                // Wine Mono supports basic system visual styles out of the box.
                // We use standard System-level DPI to prevent blurred elements or layout breakages.
                SetProcessDPIAware();
            }
            catch
            {
                // Ignore failure on systems that don't support it
            }

            Application.Run(new MainForm());
        }

        [System.Runtime.InteropServices.DllImport("user32.dll")]
        private static extern bool SetProcessDPIAware();
    }
}
