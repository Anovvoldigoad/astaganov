import React, { useState } from "react";
import JSZip from "jszip";
import { csharpProjectFiles } from "../csharp_project_data";
import { CsharpFile } from "../types";
import { Folder, FileCode, Download, Edit3, Save, CheckCircle, Code } from "lucide-react";

export default function CodeBrowser() {
  const [projectFiles, setProjectFiles] = useState<CsharpFile[]>(csharpProjectFiles);
  const [selectedFile, setSelectedFile] = useState<CsharpFile>(csharpProjectFiles[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedCode, setEditedCode] = useState("");
  const [isZipping, setIsZipping] = useState(false);
  const [zipSuccess, setZipSuccess] = useState(false);

  const handleSelectFile = (file: CsharpFile) => {
    setSelectedFile(file);
    setEditedCode(file.content);
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    setEditedCode(selectedFile.content);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setProjectFiles(prev => prev.map(f => f.path === selectedFile.path ? { ...f, content: editedCode } : f));
    setSelectedFile(prev => ({ ...prev, content: editedCode }));
    setIsEditing(false);
  };

  // Build and Download Visual Studio Project ZIP
  const handleDownloadZip = async () => {
    setIsZipping(true);
    setZipSuccess(false);

    try {
      const zip = new JSZip();

      // Create folder structure inside ZIP
      projectFiles.forEach(file => {
        zip.file(file.path, file.content);
      });

      // Include a useful README file in root
      const readmeContent = `=====================================================
NSC Mod Manager Lite - (Winlator-Compatible Edition)
=====================================================

A lightweight, high-performance mod manager for:
- NARUTO X BORUTO Ultimate Ninja STORM CONNECTIONS
- NARUTO SHIPPUDEN: Ultimate Ninja STORM 4

Targeted specifically for perfect execution inside Wine and Winlator container environments on Android.

-------------------------
DEVELOPER BUILD CONTROLS
-------------------------
1. Target Framework: .NET Framework 4.8
2. CPU Target / Platform: x86 (32-bit Assembly)
3. Rendering UI Library: Windows Forms (GDI+ flat rendering)
4. Dependencies: Zero third-party packages, pure Base Class Library.

-------------------------
HOW TO COMPILE
-------------------------
1. Open "NscModManagerLite.sln" in Microsoft Visual Studio (2019, 2022, or higher).
2. Configure Build Target to "Release" and "x86".
3. Click "Build Solution" (F6).
4. Find the standalone compiled "NscModManagerLite.exe" in "NscModManagerLite/bin/Release/".

-------------------------
WINLATOR CONFIGURATION
-------------------------
- Put the compiled ".exe" in your Wine drive prefix or storage folder on your phone.
- Configure your Winlator container settings:
  * Wine Version: Wine 8.0 or 9.0 stable (Wine-mono installed).
  * Direct3D Translation layer: Turnip (DXVK) is fine for game, but you can turn off DXVK for this manager to save CPU.
  * Windows Version: Windows 10
- Launch the ".exe" directly in Winlator!

Enjoy modding storm connections and Storm 4!
Original Branding, custom lightweight architecture.`;
      
      zip.file("README_WINLATOR_SETUP.txt", readmeContent);

      // Generate the zip file as a binary blob
      const content = await zip.generateAsync({ type: "blob" });
      
      // Trigger native browser download
      const link = document.createElement("a");
      link.href = URL.createObjectURL(content);
      link.download = "NSC_Mod_Manager_Winlator_Solution.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setZipSuccess(true);
      setTimeout(() => setZipSuccess(false), 3000);
    } catch (err) {
      console.error("Zipping failed:", err);
      alert("Failed to build Visual Studio Project zip file.");
    } finally {
      setIsZipping(false);
    }
  };

  // Group files by category
  const categories = {
    Root: projectFiles.filter(f => f.category === "Root"),
    Forms: projectFiles.filter(f => f.category === "Forms"),
    Core: projectFiles.filter(f => f.category === "Core"),
    Properties: projectFiles.filter(f => f.category === "Properties")
  };

  return (
    <div className="grid grid-cols-12 gap-6 items-start">
      {/* File Tree Sidebar (3 columns) */}
      <div className="col-span-4 bg-white border border-[#ADADAD] rounded-sm p-4 text-gray-700 shadow-xs self-stretch flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-1.5 border-b border-[#ADADAD] pb-2">
            <Code className="w-4 h-4 text-red-600" /> C# Solution Explorer
          </h3>
          <p className="text-[11px] text-gray-500 mb-2 leading-relaxed">
            Targeting .NET Framework 4.8 / Windows Forms x86. No WPF.
          </p>
        </div>

        {/* Tree Directory */}
        <div className="flex-1 overflow-y-auto space-y-3.5 text-xs">
          
          {/* Solution Root Category */}
          <div>
            <div className="flex items-center gap-1.5 text-gray-800 font-bold mb-1">
              <Folder className="w-3.5 h-3.5 text-red-600 fill-current" />
              <span>Solution Items</span>
            </div>
            <div className="pl-4 flex flex-col gap-1 border-l border-[#ADADAD] ml-1.5">
              {categories.Root.map(f => (
                <button
                  key={f.path}
                  onClick={() => handleSelectFile(f)}
                  className={`flex items-center gap-1.5 py-1 px-2 rounded-xs w-full text-left cursor-pointer transition-all ${
                    selectedFile.path === f.path ? "bg-red-50 text-red-700 border border-red-300 font-bold shadow-xs" : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span className="truncate">{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Forms Category */}
          <div>
            <div className="flex items-center gap-1.5 text-gray-800 font-bold mb-1">
              <Folder className="w-3.5 h-3.5 text-red-600 fill-current" />
              <span>Forms/ (UI Elements)</span>
            </div>
            <div className="pl-4 flex flex-col gap-1 border-l border-[#ADADAD] ml-1.5">
              {categories.Forms.map(f => (
                <button
                  key={f.path}
                  onClick={() => handleSelectFile(f)}
                  className={`flex items-center gap-1.5 py-1 px-2 rounded-xs w-full text-left cursor-pointer transition-all ${
                    selectedFile.path === f.path ? "bg-red-50 text-red-700 border border-red-300 font-bold shadow-xs" : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span className="truncate">{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Core Logic Category */}
          <div>
            <div className="flex items-center gap-1.5 text-gray-800 font-bold mb-1">
              <Folder className="w-3.5 h-3.5 text-red-600 fill-current" />
              <span>Core/ (Core Logic)</span>
            </div>
            <div className="pl-4 flex flex-col gap-1 border-l border-[#ADADAD] ml-1.5">
              {categories.Core.map(f => (
                <button
                  key={f.path}
                  onClick={() => handleSelectFile(f)}
                  className={`flex items-center gap-1.5 py-1 px-2 rounded-xs w-full text-left cursor-pointer transition-all ${
                    selectedFile.path === f.path ? "bg-red-50 text-red-700 border border-red-300 font-bold shadow-xs" : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span className="truncate">{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Properties Category */}
          <div>
            <div className="flex items-center gap-1.5 text-gray-800 font-bold mb-1">
              <Folder className="w-3.5 h-3.5 text-red-600 fill-current" />
              <span>Properties/</span>
            </div>
            <div className="pl-4 flex flex-col gap-1 border-l border-[#ADADAD] ml-1.5">
              {categories.Properties.map(f => (
                <button
                  key={f.path}
                  onClick={() => handleSelectFile(f)}
                  className={`flex items-center gap-1.5 py-1 px-2 rounded-xs w-full text-left cursor-pointer transition-all ${
                    selectedFile.path === f.path ? "bg-red-50 text-red-700 border border-red-300 font-bold shadow-xs" : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span className="truncate">{f.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Exporter triggers */}
        <div className="border-t border-[#ADADAD] pt-4 mt-auto">
          <button
            onClick={handleDownloadZip}
            disabled={isZipping}
            className={`w-full py-2.5 px-4 rounded-sm font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-xs ${
              zipSuccess 
                ? "bg-green-700 text-white" 
                : "bg-red-700 hover:bg-red-800 text-white"
            }`}
          >
            {zipSuccess ? (
              <>
                <CheckCircle className="w-4 h-4" /> Download Ready!
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                {isZipping ? "Packaging Solution..." : "Download C# Solution (.ZIP)"}
              </>
            )}
          </button>
          <p className="text-[10px] text-gray-500 mt-2 text-center">
            Bundles sln, csproj, forms, designer files, assemblies, and resources. Ready to build in VS!
          </p>
        </div>
      </div>

      {/* Interactive Code Viewer / Editor Area (8 columns) */}
      <div className="col-span-8 flex flex-col border border-[#ADADAD] rounded-sm overflow-hidden bg-[#1E1E1E] text-gray-100 shadow-xs h-[560px]">
        {/* Editor Toolbar Header */}
        <div className="bg-[#E1E1E1] border-b border-[#ADADAD] px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-red-600" />
            <span className="text-xs font-bold font-mono tracking-wide text-gray-800">
              {selectedFile.path}
            </span>
            <span className="text-[9px] bg-white text-gray-600 border border-[#ADADAD] px-2 py-0.5 rounded-xs font-bold uppercase">
              C# Code
            </span>
          </div>

          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSaveEdit}
                  className="px-3 py-1 bg-green-700 hover:bg-green-800 text-white font-bold rounded-sm text-xs flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1 bg-white hover:bg-gray-100 text-gray-700 border border-[#ADADAD] rounded-sm text-xs cursor-pointer shadow-xs"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={handleStartEdit}
                className="px-3 py-1 bg-white hover:bg-gray-100 text-gray-700 border border-[#ADADAD] font-bold rounded-sm text-xs flex items-center gap-1 cursor-pointer shadow-xs"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Code
              </button>
            )}
          </div>
        </div>

        {/* Code Content Editor Area */}
        <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-[#D4D4D4]">
          {isEditing ? (
            <textarea
              value={editedCode}
              onChange={(e) => setEditedCode(e.target.value)}
              className="w-full h-full bg-transparent text-[#D4D4D4] font-mono outline-hidden border-0 p-0 resize-none leading-relaxed text-xs focus:ring-0"
              spellCheck="false"
            />
          ) : (
            <pre className="whitespace-pre overflow-x-auto selection:bg-red-900/40 select-text">
              {selectedFile.content}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
