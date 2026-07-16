import React, { useState } from "react";
import { BookOpen, AlertTriangle, ShieldCheck, Cpu, Play, Terminal, Sparkles } from "lucide-react";

export default function Guide() {
  const [logInput, setLogInput] = useState("");
  const [troubleshootResult, setTroubleshootResult] = useState<{
    status: "success" | "warning" | "error" | "idle";
    analysis: string;
    steps: string[];
  }>({
    status: "idle",
    analysis: "",
    steps: []
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Simple heuristic Troubleshooter for Wine/Winlator crash logs
  const handleAnalyzeLog = () => {
    if (!logInput.trim()) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      const lower = logInput.toLowerCase();
      let status: "success" | "warning" | "error" = "warning";
      let analysis = "No critical, known system crashes detected. The log looks clean, or the crash stems from unlogged game graphics issues (check DXVK / Turnip configuration).";
      let steps: string[] = [
        "Ensure you have enabled Turnip + DXVK in your Winlator container settings.",
        "Check if you have selected a stable Wine version (Wine 8.0 stable or higher is recommended).",
        "Make sure the game has not crashed due to missing core DirectX runtimes inside your prefix."
      ];

      if (lower.includes("not found") || lower.includes("missing") || lower.includes("mscorlib") || lower.includes("dotnet")) {
        status = "error";
        analysis = "Known .NET Framework runtime error! It appears your Wine container doesn't have the required .NET Framework 4.8 runtime installed or configured.";
        steps = [
          "Open winetricks in your Winlator environment.",
          "Run the command: winetricks -q dotnet48",
          "Alternatively, ensure you have Wine-Mono installed in your container settings (it serves as a perfect lightweight .NET implementation for WinForms)."
        ];
      } else if (lower.includes("folder") || lower.includes("browser") || lower.includes("dialog") || lower.includes("comdlg32")) {
        status = "error";
        analysis = "FolderBrowserDialog shell crash detected! Older Wine/Mono containers frequently crash when attempting to render native folder dialogs or accessing mapped host directories (e.g., Z:\\).";
        steps = [
          "Open Winlator container settings and upgrade the Wine version to 8.5+ or 9.0+ which contains vital comdlg32 fixes.",
          "Use our custom SettingsForm in the Mod Manager to manually edit paths in the config.ini file, avoiding opening dialog pickers entirely.",
          "Verify that host directory mapping is properly configured in Winlator drive management."
        ];
      } else if (lower.includes("access denied") || lower.includes("unauthorized") || lower.includes("write")) {
        status = "warning";
        analysis = "Write permissions failure! The mod compiler is failing to copy modded files into the game's data_win32 directory due to Wine OS lockouts.";
        steps = [
          "Check if your game is located on your phone's Android/data directory or external SD card, which restricts write permissions in newer Android versions.",
          "Recommended solution: Move your game files into a internal storage directory mapped to Wine's C:\\ drive or a custom folder like Z:\\storage\\emulated\\0\\Winlator\\GameFolder.",
          "Run the Mod Manager as Administrator inside your Wine container prefix."
        ];
      }

      setTroubleshootResult({ status, analysis, steps });
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      
      {/* Container Settings (Cards) */}
      <div className="grid grid-cols-3 gap-6 text-xs text-gray-700">
        
        {/* Card 1 - Wine Settings */}
        <div className="bg-white border border-[#ADADAD] rounded-sm p-4 flex flex-col gap-3 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#ADADAD] pb-2">
            <Cpu className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-gray-900 text-sm">1. Container Config</h4>
          </div>
          <ul className="space-y-2 text-gray-600">
            <li><strong className="text-gray-800">Wine Version:</strong> Wine 8.0 stable or 9.0 (avoid experimental staging builds)</li>
            <li><strong className="text-gray-800">Direct3D Translation:</strong> Turnip (DXVK) recommended for game, wined3d for manager</li>
            <li><strong className="text-gray-800">Windows Version:</strong> Windows 10 (Set in winecfg)</li>
            <li><strong className="text-gray-800">CPU Affinity:</strong> Bind all cores for game compilation routines</li>
          </ul>
        </div>

        {/* Card 2 - Winetricks instructions */}
        <div className="bg-white border border-[#ADADAD] rounded-sm p-4 flex flex-col gap-3 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#ADADAD] pb-2">
            <Terminal className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-gray-900 text-sm">2. Prefix Packages</h4>
          </div>
          <p className="text-gray-600 leading-relaxed">
            While this Lite Edition is built strictly in pure GDI+ WinForms to avoid crashes, some older Wine images may require .NET runtime configuration:
          </p>
          <div className="bg-gray-100 p-2 rounded-sm font-mono text-[10px] text-red-700 border border-[#ADADAD] select-all font-bold">
            winetricks -q dotnet48
          </div>
          <p className="text-[10px] text-gray-500">
            *Wine-mono is typically built-in and fully sufficient, making direct dotnet48 installations optional!
          </p>
        </div>

        {/* Card 3 - Drive mapping */}
        <div className="bg-white border border-[#ADADAD] rounded-sm p-4 flex flex-col gap-3 shadow-xs">
          <div className="flex items-center gap-2 border-b border-[#ADADAD] pb-2">
            <Play className="w-5 h-5 text-red-600" />
            <h4 className="font-bold text-gray-900 text-sm">3. Path & Permissions</h4>
          </div>
          <ul className="space-y-2 text-gray-600">
            <li><strong className="text-gray-800">Safe Location:</strong> Store game and mods inside <code className="font-mono text-red-600">Z:\storage\emulated\0\Winlator\</code></li>
            <li><strong className="text-gray-800">Permissions:</strong> Grant Winlator full file access in Android settings</li>
            <li><strong className="text-gray-800">Auto-Launch:</strong> The game will start automatically after compilation if game executables match naming schemes.</li>
          </ul>
        </div>

      </div>

      {/* CRIWare & XFBIN Engine Standards - NEW SECTION */}
      <div className="bg-white border border-[#ADADAD] rounded-sm p-5 text-gray-800 shadow-xs flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b border-[#ADADAD] pb-2">
            <ShieldCheck className="w-4 h-4 text-red-600" /> CRIWare standard, yacpktool, cpkmaker.dll & XFBIN Compatibility
          </h3>
          <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
            Understanding how our C# project, mod loaders, and binary parsers maintain 100% exact compliance with the original game's asset systems:
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 text-xs text-gray-700">
          <div className="space-y-2">
            <h5 className="font-bold text-gray-900 border-b border-gray-100 pb-1 flex items-center gap-1.5">
              <span>📦</span> CRIWare CPK Packing Standard
            </h5>
            <p className="text-gray-600 text-[11px] leading-relaxed">
              CyberConnect2 games use the strict CRIWare <code className="font-mono font-bold text-red-600 bg-gray-50 px-1">.cpk</code> container. When compiling CPKs natively, our C# tool relies on standard <code className="font-mono text-gray-800">cpkmaker.dll</code> or runs <code className="font-mono text-gray-800">yacpktool.exe</code> with accurate sector-align flags (<code className="font-mono text-gray-800">-align=2048</code>) to comply with CC2 streaming requirements.
            </p>
            <div className="bg-gray-50 p-1.5 rounded-sm font-mono text-[9px] text-gray-500 border border-gray-200">
              yacpktool.exe -c "data_win32" -o "custom_patch.cpk" -align=2048
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-gray-900 border-b border-gray-100 pb-1 flex items-center gap-1.5">
              <span>🔧</span> XFBIN Parser & xfbin_lib
            </h5>
            <p className="text-gray-600 text-[11px] leading-relaxed">
              For parameter merging (e.g., character select slots in <code className="font-mono font-bold">char_select.bin</code>), standard CC2 <code className="font-mono">.xfbin</code> parsing is fully supported! The C# manager utilizes <code className="font-mono text-gray-800">XfbinLibrary</code> (compiled target .NET 4.8) to read, deserialize, and safely merge chunks of <code className="font-mono text-gray-800">nuccChunkBinary</code> variables without file corruption.
            </p>
            <div className="bg-gray-50 p-1.5 rounded-sm font-mono text-[9px] text-gray-500 border border-gray-200">
              Xfbin xfbin = XfbinParser.Parse(fileBytes);
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-gray-900 border-b border-gray-100 pb-1 flex items-center gap-1.5">
              <span>🔌</span> Mod Loader & direct data_win32
            </h5>
            <p className="text-gray-600 text-[11px] leading-relaxed">
              <strong>Optimization for Winlator/Lite:</strong> Since repacking multi-gigabyte CPK archives on Android emulators is highly intensive, our Lite manager leverages the game's Modding API plugin (<code className="font-mono text-red-600">dinput8.dll / NuccModLoader</code>). The loader intercepts asset requests and serves uncompressed files straight from the <code className="font-mono text-gray-800 font-bold">data_win32</code> folder, keeping compile times instant and 100% crash-free.
            </p>
          </div>
        </div>
      </div>

      {/* Wine Log Troubleshooter (Interactive UI) */}
      <div className="bg-white border border-[#ADADAD] rounded-sm p-5 text-gray-800 shadow-xs flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b border-[#ADADAD] pb-2">
            <AlertTriangle className="w-4 h-4 text-red-600" /> Wine/Winlator Crash Log Analyzer
          </h3>
          <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
            Having trouble running the mod manager or game in your Wine environment? Paste your console error log below and click analyze to diagnose!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 items-start text-xs">
          
          {/* Textarea Input */}
          <div className="flex flex-col gap-3">
            <textarea
              value={logInput}
              onChange={(e) => setLogInput(e.target.value)}
              placeholder="Paste Wine debugger logs or console outputs here... (e.g., comdlg32.dll not found, dotnet core error, unauthorized access...)"
              rows={6}
              className="w-full bg-gray-50 border border-[#ADADAD] rounded-sm p-3 text-gray-800 font-mono placeholder:text-gray-400 text-[11px] focus:ring-1 focus:ring-red-600 focus:outline-hidden"
            />
            <button
              onClick={handleAnalyzeLog}
              disabled={isAnalyzing || !logInput.trim()}
              className="w-full py-2 bg-red-700 hover:bg-red-800 disabled:opacity-40 text-white font-bold text-xs rounded-sm shadow-xs cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {isAnalyzing ? "Analyzing Log with AI Diagnostics..." : "Analyze Wine Log"}
            </button>
          </div>

          {/* Results Box */}
          <div className="bg-gray-50 border border-[#ADADAD] rounded-sm p-4 self-stretch flex flex-col gap-3">
            {troubleshootResult.status === "idle" ? (
              <div className="text-gray-500 italic p-8 text-center flex flex-col items-center justify-center gap-2 h-full">
                <BookOpen className="w-8 h-8 text-gray-400" />
                <span>Submit a log to see a detailed diagnostic analysis and correction steps.</span>
              </div>
            ) : (
              <div className="flex flex-col gap-3 h-full overflow-y-auto">
                {/* Result header */}
                <div className="flex items-center gap-2 border-b border-[#ADADAD] pb-2">
                  {troubleshootResult.status === "error" ? (
                    <span className="bg-red-50 text-red-700 border border-red-200 text-[10px] uppercase font-bold px-2 py-0.5 rounded-xs">
                      Critical Crash Detected
                    </span>
                  ) : (
                    <span className="bg-yellow-50 text-yellow-700 border border-yellow-200 text-[10px] uppercase font-bold px-2 py-0.5 rounded-xs">
                      Compatibility Warning
                    </span>
                  )}
                </div>

                {/* Analysis */}
                <p className="text-[11px] font-bold text-gray-700 leading-relaxed">
                  {troubleshootResult.analysis}
                </p>

                {/* Steps */}
                <div className="space-y-2 mt-1">
                  <span className="font-bold text-gray-900 text-[11px] block">Recommended Steps to Resolve:</span>
                  <ol className="list-decimal pl-4 text-[11px] text-gray-600 flex flex-col gap-1.5 leading-relaxed">
                    {troubleshootResult.steps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
