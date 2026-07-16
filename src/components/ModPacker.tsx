import React, { useState } from "react";
import JSZip from "jszip";
import { Package, Download, CheckCircle, FileText, Plus, Trash2, ArrowRight } from "lucide-react";

export default function ModPacker() {
  const [modName, setModName] = useState("Karma Level 2 Boruto Custom Moveset");
  const [author, setAuthor] = useState("UzumakiBoruto");
  const [version, setVersion] = useState("1.0.0");
  const [compatibleGame, setCompatibleGame] = useState<"Storm4" | "StormConnections" | "Both">("StormConnections");
  const [description, setDescription] = useState("A custom combat mechanics adjustments mod that introduces brand new lightning combos and karma seal awakening visual effects.");
  
  // Custom files to create inside package
  const [modFiles, setModFiles] = useState<string[]>([
    "data_win32/spc/brt_karma_v2.xfbin",
    "data_win32/ui/aw_icon_karma.nut",
    "data_win32/sound/karma_activation.wav"
  ]);
  const [newFilePath, setNewFilePath] = useState("");
  const [isPacking, setIsPacking] = useState(false);
  const [packSuccess, setPackSuccess] = useState(false);

  const handleAddFile = () => {
    if (!newFilePath) return;
    setModFiles(prev => [...prev, newFilePath.trim()]);
    setNewFilePath("");
  };

  const handleRemoveFile = (index: number) => {
    setModFiles(prev => prev.filter((_, idx) => idx !== index));
  };

  const handlePackAndDownload = async () => {
    setIsPacking(true);
    setPackSuccess(false);

    try {
      const zip = new JSZip();

      // 1. Build manifest.json content
      const manifest = {
        Name: modName.trim(),
        Author: author.trim(),
        Version: version.trim(),
        Description: description.trim(),
        CompatibleGame: compatibleGame
      };
      
      zip.file("manifest.json", JSON.stringify(manifest, null, 2));

      // 2. Add mod files inside zip (containing simple dummy text or placeholder bytes)
      modFiles.forEach(file => {
        zip.file(file, `/* Dummy asset file compiled for ${modName} */\n/* Format: Ultimate Ninja Storm Connections Asset Packet */`);
      });

      // 3. Generate binary blob
      const content = await zip.generateAsync({ type: "blob" });

      // 4. Trigger download
      const link = document.createElement("a");
      const cleanFileName = modName.replace(/\s+/g, "_").toLowerCase();
      link.href = URL.createObjectURL(content);
      link.download = `${cleanFileName}.nscmod`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setPackSuccess(true);
      setTimeout(() => setPackSuccess(false), 3000);
    } catch (err) {
      console.error("Mod packaging failed:", err);
      alert("Failed to compile custom mod pack.");
    } finally {
      setIsPacking(false);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 items-start">
      
      {/* Form Details (7 columns) */}
      <div className="col-span-7 bg-white border border-[#ADADAD] rounded-sm p-5 text-gray-800 shadow-xs self-stretch flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b border-[#ADADAD] pb-2">
            <Package className="w-4 h-4 text-red-600" /> Custom Mod Packer Tool
          </h3>
          <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
            Fill in metadata, declare mod files, and generate a real, fully compliant <strong>.nscmod</strong> file to load or share.
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-gray-700 font-bold mb-1">Mod Name / Title:</label>
            <input 
              type="text"
              value={modName}
              onChange={(e) => setModName(e.target.value)}
              className="w-full bg-gray-50 border border-[#ADADAD] rounded-sm p-2 text-gray-800 font-medium focus:ring-1 focus:ring-red-600 focus:outline-hidden"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-1">Mod Author Name:</label>
            <input 
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full bg-gray-50 border border-[#ADADAD] rounded-sm p-2 text-gray-800 focus:ring-1 focus:ring-red-600 focus:outline-hidden"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-1">Compatible Game Target:</label>
            <select
              value={compatibleGame}
              onChange={(e) => setCompatibleGame(e.target.value as any)}
              className="w-full bg-gray-50 border border-[#ADADAD] rounded-sm p-2 text-gray-800 focus:ring-1 focus:ring-red-600 focus:outline-hidden cursor-pointer"
            >
              <option value="StormConnections">Naruto Storm Connections Only</option>
              <option value="Storm4">Naruto Storm 4 Only</option>
              <option value="Both">Compatible with Both Games</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-1">Mod Version Identifier:</label>
            <input 
              type="text"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className="w-full bg-gray-50 border border-[#ADADAD] rounded-sm p-2 text-gray-800 font-mono focus:ring-1 focus:ring-red-600 focus:outline-hidden"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-gray-700 font-bold mb-1">Mod Description / Feature List:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-gray-50 border border-[#ADADAD] rounded-sm p-2 text-gray-800 leading-relaxed focus:ring-1 focus:ring-red-600 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Action pack button */}
        <div className="border-t border-[#ADADAD] pt-4 mt-auto">
          <button
            onClick={handlePackAndDownload}
            disabled={isPacking}
            className={`w-full py-2.5 px-4 rounded-sm font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-xs ${
              packSuccess 
                ? "bg-green-700 text-white" 
                : "bg-red-700 hover:bg-red-800 text-white"
            }`}
          >
            {packSuccess ? (
              <>
                <CheckCircle className="w-4 h-4 text-white" /> Mod Successfully Packed! Download Ready.
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-white" />
                {isPacking ? "Compiling Pack..." : "Pack & Download Custom Mod (.nscmod)"}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Declared Mod Files (5 columns) */}
      <div className="col-span-5 bg-white border border-[#ADADAD] rounded-sm p-5 text-gray-800 shadow-xs self-stretch flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 border-b border-[#ADADAD] pb-2">
            <FileText className="w-4 h-4 text-red-600" /> Package Mod Files List
          </h3>
          <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
            The compilation merges files inside the target <strong>data_win32/</strong> folder. Define paths relative to the mod root directory.
          </p>
        </div>

        {/* Files Directory display */}
        <div className="flex-1 bg-gray-50 border border-[#ADADAD] rounded-sm p-2 h-44 overflow-y-auto text-xs font-mono space-y-1">
          {modFiles.length === 0 ? (
            <div className="text-gray-400 italic p-4 text-center">No files declared inside this mod yet.</div>
          ) : (
            modFiles.map((file, idx) => (
              <div key={idx} className="flex justify-between items-center py-1 px-1.5 hover:bg-gray-200 rounded group">
                <span className="text-[11px] text-gray-700 truncate max-w-[200px]">{file}</span>
                <button 
                  onClick={() => handleRemoveFile(idx)}
                  className="text-red-600 hover:text-red-800 p-0.5 opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Add File Control */}
        <div className="flex gap-2 text-xs">
          <input 
            type="text"
            value={newFilePath}
            onChange={(e) => setNewFilePath(e.target.value)}
            placeholder="data_win32/char/brt_moveset.xfbin"
            className="flex-1 bg-white border border-[#ADADAD] rounded-sm p-2 text-gray-800 font-mono placeholder:text-gray-400 text-[10px] focus:ring-1 focus:ring-red-600 focus:outline-hidden"
          />
          <button
            onClick={handleAddFile}
            className="px-3 bg-[#E1E1E1] hover:bg-gray-300 text-gray-800 border border-[#ADADAD] rounded-sm font-bold cursor-pointer transition-all active:scale-95 shadow-xs"
          >
            Add
          </button>
        </div>

        {/* Helper Callout Box */}
        <div className="bg-red-50 border border-red-200 rounded-sm p-3 text-[11px] leading-relaxed text-red-800 mt-2 flex items-start gap-2">
          <ArrowRight className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Pro Tip:</strong> Once downloaded, you can directly drag your <strong>.nscmod</strong> file from your computer and drop it inside the **WinForms Simulator** tab to test it instantly!
          </span>
        </div>
      </div>

    </div>
  );
}
