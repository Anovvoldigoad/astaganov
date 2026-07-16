import React, { useState } from "react";
import Simulator from "./components/Simulator";
import CodeBrowser from "./components/CodeBrowser";
import ModPacker from "./components/ModPacker";
import Guide from "./components/Guide";
import { 
  Monitor, 
  Code2, 
  FolderPlus, 
  HelpCircle, 
  Cpu, 
  Flame, 
  Github, 
  Play, 
  ArrowRight
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"simulator" | "code" | "packer" | "guide">("simulator");

  return (
    <div className="min-h-screen bg-[#F0F0F0] text-gray-800 flex flex-col font-sans select-none selection:bg-red-100">
      
      {/* Decorative Top Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 w-full" />

      {/* Primary Header Section */}
      <header className="bg-white border-b border-[#ADADAD] shadow-xs px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand Grouping */}
          <div className="flex items-center gap-3.5">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-red-600 rounded opacity-70 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative px-3.5 py-2.5 bg-red-700 text-white rounded font-black text-lg tracking-wider border border-red-800">
                NSC
              </div>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-gray-950 uppercase">
                  NSC Mod Manager Lite
                </h1>
                <span className="text-[10px] font-bold bg-red-100 text-red-700 border border-red-200 px-2 py-0.5 rounded uppercase tracking-wider">
                  Winlator Edition
                </span>
              </div>
              <p className="text-xs text-gray-600 font-medium">
                High-performance mod integration engine for Naruto Storm Connections & Storm 4.
              </p>
            </div>
          </div>

          {/* Quick Technical Architecture Spec Panel */}
          <div className="flex items-center gap-6 text-[11px] text-gray-600 font-mono bg-gray-50 px-4 py-2 rounded border border-[#ADADAD] shadow-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              <span>Target: <strong className="text-gray-900 font-bold">x86 Assembly</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-gray-400" />
              <span>Runtime: <strong className="text-gray-900 font-bold">.NET Framework 4.8</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-gray-400" />
              <span>UI: <strong className="text-gray-900 font-bold">GDI+ WinForms (Zero GPU Lag)</strong></span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-6 flex flex-col gap-6">
        
        {/* Navigation Tabs Bar */}
        <div className="flex border-b border-[#ADADAD] gap-1 overflow-x-auto">
          <button
            onClick={() => setActiveTab("simulator")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border-t-2 border-x transition-all cursor-pointer ${
              activeTab === "simulator"
                ? "border-t-red-600 border-x-[#ADADAD] border-b-[#F0F0F0] -mb-px bg-[#F0F0F0] text-red-700"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-200/50"
            }`}
          >
            <Monitor className="w-4 h-4" /> WinForms Simulator
          </button>
          
          <button
            onClick={() => setActiveTab("code")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border-t-2 border-x transition-all cursor-pointer ${
              activeTab === "code"
                ? "border-t-red-600 border-x-[#ADADAD] border-b-[#F0F0F0] -mb-px bg-[#F0F0F0] text-red-700"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-200/50"
            }`}
          >
            <Code2 className="w-4 h-4" /> C# Solution Explorer
          </button>

          <button
            onClick={() => setActiveTab("packer")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border-t-2 border-x transition-all cursor-pointer ${
              activeTab === "packer"
                ? "border-t-red-600 border-x-[#ADADAD] border-b-[#F0F0F0] -mb-px bg-[#F0F0F0] text-red-700"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-200/50"
            }`}
          >
            <FolderPlus className="w-4 h-4" /> Custom Mod Packer
          </button>

          <button
            onClick={() => setActiveTab("guide")}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border-t-2 border-x transition-all cursor-pointer ${
              activeTab === "guide"
                ? "border-t-red-600 border-x-[#ADADAD] border-b-[#F0F0F0] -mb-px bg-[#F0F0F0] text-red-700"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-200/50"
            }`}
          >
            <HelpCircle className="w-4 h-4" /> Setup & Wine Troubleshooter
          </button>
        </div>

        {/* Selected Tab Content Panels */}
        <div className="flex-1">
          {activeTab === "simulator" && (
            <div className="space-y-6">
              <div className="bg-white border border-[#ADADAD] rounded p-4 text-xs text-gray-700 leading-relaxed max-w-4xl mx-auto flex items-start gap-3 shadow-xs">
                <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-bold mt-0.5 shrink-0 uppercase">
                  SIMULATION
                </span>
                <p>
                  This is a fully interactive, simulated preview of the <strong className="text-gray-900">NSC Mod Manager Lite</strong> C# Windows desktop application! Drag-and-drop compiled <strong className="text-gray-900">.nscmod</strong> package archives into the list, modify active roster slots, reorder compile queues, or toggle settings to see exactly how the lightweight GDI engine operates under Android Winlator.
                </p>
              </div>
              <Simulator />
            </div>
          )}

          {activeTab === "code" && (
            <div className="space-y-4">
              <div className="bg-white border border-[#ADADAD] rounded p-4 text-xs text-gray-700 leading-relaxed max-w-7xl flex items-start gap-3 shadow-xs">
                <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-bold mt-0.5 shrink-0 uppercase">
                  SOURCE CODE
                </span>
                <p>
                  Explore and edit the fully structured, lightweight C# source files constructed for our solution. You can edit file contents directly inside the editor, and click <strong className="text-gray-900">Download C# Solution (.ZIP)</strong> to instantly package a complete, fully compilable Microsoft Visual Studio solution containing files, properties, assemblies, and references!
                </p>
              </div>
              <CodeBrowser />
            </div>
          )}

          {activeTab === "packer" && (
            <div className="space-y-4">
              <div className="bg-white border border-[#ADADAD] rounded p-4 text-xs text-gray-700 leading-relaxed max-w-7xl flex items-start gap-3 shadow-xs">
                <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-bold mt-0.5 shrink-0 uppercase">
                  DEVELOPER UTILITY
                </span>
                <p>
                  Create your own custom <strong className="text-gray-900">.nscmod</strong> package files directly from the browser! Specify package names, compatible games, description text, and include custom file structures. Once downloaded, you can test-install your custom mod by dragging the downloaded file directly into our <strong className="text-gray-900">WinForms Simulator</strong>!
                </p>
              </div>
              <ModPacker />
            </div>
          )}

          {activeTab === "guide" && (
            <div className="space-y-4">
              <div className="bg-white border border-[#ADADAD] rounded p-4 text-xs text-gray-700 leading-relaxed max-w-7xl flex items-start gap-3 shadow-xs">
                <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-bold mt-0.5 shrink-0 uppercase">
                  DOCUMENTATION
                </span>
                <p>
                  Learn how to configure your Wine and Winlator containers for high-performance mod installations. Paste complex container errors or Wine debug logs into our interactive troubleshooter to analyze root causes and receive customized steps to fix them.
                </p>
              </div>
              <Guide />
            </div>
          )}
        </div>

      </main>

      {/* Clean Bottom Footer */}
      <footer className="bg-[#E1E1E1] border-t border-[#ADADAD] py-5 text-center text-[11px] text-gray-600 font-medium">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 NSC Mod Manager Lite. Dedicated Winlator-Compatible Edition.</p>
          <div className="flex gap-4">
            <span className="hover:text-gray-900 transition-all">Pure GDI+ Rendering</span>
            <span>•</span>
            <span className="hover:text-gray-900 transition-all">No WPF Overhead</span>
            <span>•</span>
            <span className="hover:text-gray-900 transition-all">Optimized for x86 Wine/Mono</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
