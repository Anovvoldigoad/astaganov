import React, { useState, useEffect, useRef } from "react";
import JSZip from "jszip";
import { SimulatedMod, Character } from "../types";
import { 
  Play, 
  Trash2, 
  Settings, 
  Info, 
  Plus, 
  ChevronUp, 
  ChevronDown, 
  Terminal, 
  FolderOpen, 
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from "lucide-react";

export default function Simulator() {
  const [activeTab, setActiveTab] = useState<"Connections" | "Storm4">("Connections");
  const [mods, setMods] = useState<SimulatedMod[]>([
    {
      id: "mod-1",
      name: "Baryon Mode Naruto Awakening Fix",
      author: "StormNinja99",
      version: "1.2.0",
      description: "Restores authentic anime moveset and visuals for Naruto's Baryon Mode awakening state.",
      compatibleGame: "StormConnections",
      enabled: true,
      files: ["data_win32/spc/nrt_baryon.xfbin", "data_win32/ui/aw_icon_baryon.nut"]
    },
    {
      id: "mod-2",
      name: "Supporting Kage Sasuke Cloak Retexture",
      author: "UchihaClan",
      version: "1.0.4",
      description: "Replaces Sasuke's wanderer cloak with a high-definition, darker styled texture pack.",
      compatibleGame: "StormConnections",
      enabled: true,
      files: ["data_win32/char/ssk_cloak_hd.xfbin"]
    },
    {
      id: "mod-3",
      name: "Storm 4 Sage Paths Ultra Combat Pack",
      author: "ModStorm",
      version: "2.0.1",
      description: "Complete rebalance of standard hitboxes and frame data for Sage Naruto and Sasuke Rinnegan.",
      compatibleGame: "Storm4",
      enabled: true,
      files: ["data_win32/param/combat_data.bin", "data_win32/spc/nrt_sixpaths.xfbin"]
    }
  ]);

  const [roster, setRoster] = useState<Character[]>([]);
  const [logs, setLogs] = useState<string[]>([
    "=== NSC Mod Manager Lite Booted ===",
    "[INFO] Running on Winlator (Wine Prefix: Default_x86_dotnet48)",
    "[INFO] Direct3D / GDI+ rendering pipelines verified: STABLE",
    "Ready for mod installation. Flat GDI styles applied."
  ]);
  
  const [selectedModId, setSelectedModId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isCompiling, setIsCompiling] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // New features state
  const [compileOnly, setCompileOnly] = useState(false);
  const [rightPanelTab, setRightPanelTab] = useState<"roster" | "plugins">("plugins");
  const [plugins, setPlugins] = useState([
    { id: "pl-1", name: "dinput8.dll (NuccModLoader Hook)", enabled: true, category: "Core", description: "DirectInput8 wrapper hook for injecting plugins into the game process." },
    { id: "pl-2", name: "UltimateStormAPI.dll (Lua/Param Hook)", enabled: true, category: "API", description: "Provides runtime APIs for editing characters, movesets, and parameters." },
    { id: "pl-3", name: "Fix60FPS.dll (Combat Frametime Patch)", enabled: false, category: "Patch", description: "Overrides physical engine step rate limits for smoother combat." },
    { id: "pl-4", name: "BypassCRCCheck.dll (Hash Validation Bypass)", enabled: true, category: "Core", description: "Bypasses archive metadata checksums to allow external overrides." },
    { id: "pl-5", name: "CustomRosterHook.dll (Unrestricted Slot Injector)", enabled: true, category: "Roster", description: "Injects dynamic character slots directly into memory without limits." }
  ]);

  // Settings state
  const [storm4Path, setStorm4Path] = useState("Z:\\storage\\emulated\\0\\Winlator\\Storm4");
  const [stormConnectionsPath, setStormConnectionsPath] = useState("Z:\\storage\\emulated\\0\\Winlator\\StormConnections");
  const [modStoragePath, setModStoragePath] = useState("C:\\Program Files\\NSCModManagerLite\\CustomMods");
  const [dpiMode, setDpiMode] = useState<"System" | "None">("System");

  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Load roster based on selected game
  useEffect(() => {
    const list = activeTab === "Connections" 
      ? [
          { id: "c1", name: "Naruto (Baryon Mode)", enabled: true },
          { id: "c2", name: "Sasuke (Supporting Kage)", enabled: true },
          { id: "c3", name: "Boruto (Karma)", enabled: true },
          { id: "c4", name: "Kawaki (Karma)", enabled: true },
          { id: "c5", name: "Jigen", enabled: true },
          { id: "c6", name: "Indra Otsutsuki", enabled: true },
          { id: "c7", name: "Asura Otsutsuki", enabled: true },
          { id: "c8", name: "Koji Kashin", enabled: true }
        ]
      : [
          { id: "s1", name: "Naruto (Sage of Six Paths)", enabled: true },
          { id: "s2", name: "Sasuke (Rinne Sharingan)", enabled: true },
          { id: "s3", name: "Sakura (Great Ninja War)", enabled: true },
          { id: "s4", name: "Kakashi (Double Mangekyo)", enabled: true },
          { id: "s5", name: "Obito (Ten-Tails Jinchuriki)", enabled: true },
          { id: "s6", name: "Madara (Reanimation Release)", enabled: true },
          { id: "s7", name: "Hashirama (Reanimation)", enabled: true },
          { id: "s8", name: "Minato (Reanimation)", enabled: true }
        ];
    setRoster(list);
  }, [activeTab]);

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${msg}`]);
  };

  const handleToggleMod = (id: string) => {
    setMods(prev => prev.map(m => m.id === id ? { ...m, enabled: !m.enabled } : m));
    const targetMod = mods.find(m => m.id === id);
    if (targetMod) {
      addLog(`Toggled mod '${targetMod.name}': ${!targetMod.enabled ? "ENABLED" : "DISABLED"}`);
    }
  };

  const handleToggleRoster = (id: string) => {
    setRoster(prev => prev.map(c => c.id === id ? { ...c, enabled: !c.enabled } : c));
    const targetChar = roster.find(c => c.id === id);
    if (targetChar) {
      addLog(`Toggled character slot '${targetChar.name}': ${!targetChar.enabled ? "ACTIVE" : "INACTIVE"}`);
    }
  };

  const handleMoveUp = () => {
    if (!selectedModId) return;
    const index = mods.findIndex(m => m.id === selectedModId);
    if (index <= 0) return;
    
    const newMods = [...mods];
    const temp = newMods[index];
    newMods[index] = newMods[index - 1];
    newMods[index - 1] = temp;
    setMods(newMods);
    addLog(`Moved mod '${temp.name}' UP in load order.`);
  };

  const handleMoveDown = () => {
    if (!selectedModId) return;
    const index = mods.findIndex(m => m.id === selectedModId);
    if (index < 0 || index >= mods.length - 1) return;

    const newMods = [...mods];
    const temp = newMods[index];
    newMods[index] = newMods[index + 1];
    newMods[index + 1] = temp;
    setMods(newMods);
    addLog(`Moved mod '${temp.name}' DOWN in load order.`);
  };

  // Compile mods simulator
  const handleCompile = () => {
    setIsCompiling(true);
    setProgress(10);
    const currentGamePath = activeTab === "Connections" ? stormConnectionsPath : storm4Path;
    addLog("=== Starting Mod Compilation ===");
    addLog(`Target Game: ${activeTab === "Connections" ? "Naruto Storm Connections" : "Naruto Storm 4"}`);
    addLog(`Game Folder: ${currentGamePath}`);
    addLog(`Mods Folder: ${modStoragePath}`);
    
    const activeMods = mods.filter(m => m.enabled && (m.compatibleGame === activeTab || m.compatibleGame === "Both"));
    addLog(`Compilation queue contains ${activeMods.length} active mods.`);

    const apiFolderName = activeTab === "Connections" ? "UltimateStormAPI" : "ModdingAPI";
    const apiParamSub = activeTab === "Connections" ? "NSC" : "NS4";

    setTimeout(() => {
      setProgress(25);
      addLog(`[API] Checking ${apiFolderName} runtime status...`);
      addLog(`[API] Injecting core runtime plugin hook 'dinput8.dll' into game root folder...`);
      
      const activePlugins = plugins.filter(p => p.enabled);
      addLog(`[API] Detected ${activePlugins.length} active Modding API runtime plugins:`);
      activePlugins.forEach(p => {
        addLog(`   + Loading runtime hook: ${p.name} [Category: ${p.category}]`);
      });

      addLog(`[API] Setting up parameter directory structures: ${apiFolderName}/param/${apiParamSub}...`);
      addLog(`[API] ${apiFolderName} dynamic hook is active and compatible.`);
    }, 400);

    setTimeout(() => {
      setProgress(45);
      addLog("Cleaning previous mod compilation files from staging 'data_win32'...");
      addLog("Reading '.cpk.info' metadata headers from active staging mods...");
      addLog("Staging compilation sequence by load order priority:");
      
      activeMods.forEach((m, idx) => {
        // Assign simulated priorities
        const priority = 10 + idx;
        const encrypt = idx % 2 === 1;
        addLog(`   -> Mod: ${m.name} | Priority: ${priority} | Encryption: ${encrypt}`);
      });
    }, 1000);

    setTimeout(() => {
      setProgress(70);
      addLog("Initializing CRIWare CPK original container indexer...");
      addLog("   + Mounting 'data1.cpk' original assets...");
      addLog("   + Mounting 'data2.cpk' updates & textures...");

      activeMods.forEach((m, idx) => {
        const encrypt = idx % 2 === 1;
        addLog(`[${idx + 1}/${activeMods.length}] Extracting, overriding, and patching assets for: ${m.name}`);
        m.files.forEach(f => {
          if (f.endsWith(".bin") || f.includes("char_select") || f.includes("characterSelectParam")) {
            addLog(`   [XFBIN-MERGE] Merging parameter entry dynamically for '${f.split("/").pop()}' to preserve original roster slots!`);
          } else {
            addLog(`   + Copying file: ${f}`);
          }
          if (encrypt && !f.includes("prm.bin.xfbin")) {
            addLog(`   [ENCRYPTION] Encrypting asset stream for '${f}' in ensc format...`);
          }
        });
      });
      
      // Inject character roster edits
      const disabledCharacters = roster.filter(c => !c.enabled);
      if (disabledCharacters.length > 0) {
        addLog(`Compiling Roster Edits: Deactivating ${disabledCharacters.length} character slots...`);
        disabledCharacters.forEach(c => {
          addLog(`   - Disabled character slot: ${c.name}`);
        });
      } else {
        addLog("Compiling Roster Edits: All standard character slots enabled.");
      }
    }, 2200);

    setTimeout(() => {
      setProgress(90);
      addLog("Packaging customized staging directory into standard CRIWare archives...");
      addLog("   -> Running yacpktool.exe with alignment -align=2048 for strict CC2 console standard...");
      addLog("   -> Generating primary 'custom_patch.cpk' containing merged high-priority variables...");
      addLog("   -> Generating fallback 'data_win32.cpk' with highest override priority...");
    }, 3600);

    setTimeout(() => {
      setProgress(100);
      addLog("Compilation successfully complete! Compiled, merged, and packed custom assets cleanly.");
      if (compileOnly) {
        addLog("Compile-only mode requested. Skipped game auto-launch. Compiled archives are finalized in the game directory.");
      } else {
        addLog(`Launching game executable: ${activeTab === "Connections" ? "NSC.exe" : "NSUNS4.exe"} with injected dynamic plugins...`);
        addLog("Game booted with Active Mod Loader! Enjoy your customized Naruto Storm experience.");
      }
      setIsCompiling(false);
    }, 4800);
  };

  // Clear compiled mods
  const handleClearAll = () => {
    if (window.confirm("Clean all compiled mods and restore original game to vanilla state?")) {
      setProgress(20);
      addLog("Initiating vanilla restore routine...");
      const apiFolderName = activeTab === "Connections" ? "UltimateStormAPI" : "ModdingAPI";
      
      setTimeout(() => {
        setProgress(50);
        addLog("[CLEAN] Successfully uninstalled active plugin loader 'dinput8.dll'.");
        addLog(`[CLEAN] Purged core ${apiFolderName} metadata & parameter merge directories.`);
      }, 500);

      setTimeout(() => {
        setProgress(80);
        addLog("Purging all modded asset files inside 'data_win32' folder...");
        addLog("Restoring roster configurations...");
      }, 1000);

      setTimeout(() => {
        setProgress(100);
        addLog("Vanilla state successfully restored! Game folder is perfectly clean.");
      }, 1500);
    }
  };

  // Drag-and-drop mod installation
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length === 0) return;

    const file = files[0];
    const name = file.name;
    const ext = name.split(".").pop()?.toLowerCase();

    const allowedExtensions = ["nsc", "ensc", "uns", "unse", "nus4", "nscmod", "nscpkg", "zip"];
    if (!ext || !allowedExtensions.includes(ext)) {
      addLog(`[ERROR] File format '${ext}' not supported. Drop .nsc, .ensc, .uns, .unse, .nus4, .nscmod, or .zip files!`);
      alert("Invalid format! Use .nsc, .ensc, .uns, .unse, .nus4, .nscmod, or .zip");
      return;
    }

    addLog(`Parsing uploaded custom package: ${name}...`);
    addLog("Reading zip headers securely using client-side JSZip...");

    try {
      const zip = await JSZip.loadAsync(file);
      const manifestFile = zip.file("manifest.json");
      
      let meta = {
        name: name.replace(/\.[^/.]+$/, "").replace(/_/g, " "),
        author: "Unknown Creator",
        version: "1.0.0",
        description: "Mod imported via manual file drag-and-drop.",
        compatibleGame: activeTab as "Storm4" | "StormConnections" | "Both"
      };

      if (manifestFile) {
        addLog("Found 'manifest.json' file. Extracting metadata...");
        const content = await manifestFile.async("string");
        try {
          const parsed = JSON.parse(content);
          meta = { ...meta, ...parsed };
        } catch {
          addLog("[WARNING] Failed to parse JSON manifest. Falling back to filename metadata.");
        }
      } else {
        addLog("[INFO] Mod package has no manifest. json. Registering with default details.");
      }

      // Collect some files inside zip
      const fileNames: string[] = [];
      zip.forEach((relativePath, zipEntry) => {
        if (!zipEntry.dir && relativePath !== "manifest.json") {
          fileNames.push(relativePath);
        }
      });

      const newMod: SimulatedMod = {
        id: "mod-" + Date.now(),
        name: meta.name,
        author: meta.author,
        version: meta.version,
        description: meta.description,
        compatibleGame: activeTab, // Bind to current game tab
        enabled: true,
        files: fileNames.length > 0 ? fileNames.slice(0, 5) : ["data_win32/char/custom_model.xfbin"]
      };

      setMods(prev => [newMod, ...prev]);
      addLog(`Successfully installed mod: ${meta.name} (v${meta.version}) by ${meta.author}!`);
    } catch (err: any) {
      addLog(`[ERROR] Failed to extract archive: ${err.message}`);
    }
  };

  const handleInstallClick = () => {
    // Generate a quick simulated mod
    const mockNames = [
      "Kawaki Karma Awakening Aura Mod",
      "Koji Kashin Summoning Toad HD Model",
      "Jigen Karma Staff Retexture",
      "Classic Kakashi Battle Damaged Outfit",
      "Boruto Karma Level 2 Mesh Fix"
    ];
    const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
    
    const newMod: SimulatedMod = {
      id: "mod-" + Date.now(),
      name: randomName,
      author: "CommunityModder",
      version: "1.0.0",
      description: "Quick-imported model mesh file.",
      compatibleGame: activeTab,
      enabled: true,
      files: ["data_win32/char/custom_addon.xfbin"]
    };

    setMods(prev => [newMod, ...prev]);
    addLog(`Manually installed: ${randomName} (v1.0.0) successfully.`);
  };

  // Filter mods based on active game
  const filteredMods = mods.filter(m => m.compatibleGame === activeTab || m.compatibleGame === "Both");

  return (
    <div className="relative">
      {/* Container simulating Winlator WinForms window */}
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`w-full max-w-4xl mx-auto bg-[#F0F0F0] text-gray-900 border-2 border-[#ADADAD] rounded shadow-xl overflow-hidden font-sans select-none transition-all ${
          isDragging ? "ring-4 ring-red-500 scale-[1.01]" : ""
        }`}
      >
        {/* Windows Title Bar */}
        <div className="bg-gradient-to-r from-red-700 to-red-900 text-white px-3 py-1.5 flex items-center justify-between font-medium text-xs tracking-wide">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-white text-red-800 flex items-center justify-center font-bold text-[9px]">
              N
            </span>
            <span>NSC Mod Manager - (Winlator-Compatible Edition - Simulation)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button className="px-2 py-0.5 hover:bg-red-800 rounded text-gray-200">_</button>
            <button className="px-2 py-0.5 hover:bg-red-800 rounded text-gray-200">□</button>
            <button className="px-2.5 py-0.5 hover:bg-red-600 rounded text-white font-bold">X</button>
          </div>
        </div>

        {/* Menu Bar */}
        <div className="bg-[#E1E1E1] border-b border-[#ADADAD] px-2 py-1 flex gap-4 text-xs font-medium text-gray-700">
          <button 
            onClick={() => setShowSettings(true)}
            className="px-2 py-1 hover:bg-gray-300 rounded flex items-center gap-1 cursor-pointer border border-transparent hover:border-[#ADADAD]"
          >
            <Settings className="w-3.5 h-3.5 text-gray-500" /> Configure Path
          </button>
          <button 
            onClick={() => setShowAbout(true)}
            className="px-2 py-1 hover:bg-gray-300 rounded flex items-center gap-1 cursor-pointer border border-transparent hover:border-[#ADADAD]"
          >
            <Info className="w-3.5 h-3.5 text-gray-500" /> About NSC Lite
          </button>
          <div className="ml-auto text-gray-500 flex items-center gap-2 pr-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-600 animate-pulse" />
            <span>Winlator Mono Engine</span>
          </div>
        </div>

        {/* Top Warning Banner / Drag Instructions */}
        {isDragging ? (
          <div className="bg-red-600 text-white py-3 text-center text-sm font-bold flex items-center justify-center gap-2 animate-bounce">
            <Plus className="w-5 h-5 animate-spin" /> Drop your Custom .nscmod / .zip file here to Install!
          </div>
        ) : (
          <div className="bg-gray-200 text-gray-700 border-b border-[#ADADAD] py-1.5 px-3 text-center text-[11px] flex items-center justify-center gap-2">
            <FolderOpen className="w-3.5 h-3.5 text-red-600" />
            <span>Drag-and-drop any custom <strong className="text-gray-900 font-bold">.nscmod</strong>, <strong className="text-gray-900 font-bold">.nscpkg</strong>, or <strong className="text-gray-900 font-bold">.zip</strong> mod directly inside this window to install it!</span>
          </div>
        )}

        {/* Game Switched Tab Bar */}
        <div className="bg-gray-200 border-b border-[#ADADAD] flex text-xs">
          <button 
            onClick={() => {
              setActiveTab("Connections");
              addLog("Switched Active Game to: STORM CONNECTIONS");
            }}
            className={`px-4 py-2 border-r border-[#ADADAD] font-bold transition-all ${
              activeTab === "Connections" 
                ? "bg-[#F0F0F0] text-red-700 border-t-2 border-t-red-600" 
                : "bg-gray-100 text-gray-600 hover:bg-gray-50"
            }`}
          >
            Storm Connections Manager
          </button>
          <button 
            onClick={() => {
              setActiveTab("Storm4");
              addLog("Switched Active Game to: STORM 4");
            }}
            className={`px-4 py-2 border-r border-[#ADADAD] font-bold transition-all ${
              activeTab === "Storm4" 
                ? "bg-[#F0F0F0] text-red-700 border-t-2 border-t-red-600" 
                : "bg-gray-100 text-gray-600 hover:bg-gray-50"
            }`}
          >
            Storm 4 Manager
          </button>
        </div>

        {/* Active Directories Row (Allows interactive folder selection for Winlator) */}
        <div className="bg-[#EAEAEA] border-b border-[#ADADAD] px-4 py-2.5 flex flex-col md:flex-row gap-3 items-center text-xs text-gray-700">
          <div className="flex-1 w-full flex items-center gap-1.5 bg-white border border-[#ADADAD] p-1.5 rounded-sm shadow-inner">
            <span className="font-bold text-red-800 shrink-0 select-none">Game Root:</span>
            <input 
              type="text" 
              value={activeTab === "Connections" ? stormConnectionsPath : storm4Path} 
              onChange={(e) => {
                if (activeTab === "Connections") {
                  setStormConnectionsPath(e.target.value);
                } else {
                  setStorm4Path(e.target.value);
                }
              }}
              className="w-full bg-transparent border-none text-[10px] font-mono focus:outline-hidden text-gray-800 p-0"
              placeholder="Path to game folder"
            />
            <button 
              onClick={() => {
                const presets = activeTab === "Connections" ? [
                  "Z:\\storage\\emulated\\0\\Winlator\\StormConnections",
                  "D:\\Games\\SteamLibrary\\steamapps\\common\\NARUTO X BORUTO Ultimate Ninja STORM CONNECTIONS",
                  "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Naruto Storm Connections"
                ] : [
                  "Z:\\storage\\emulated\\0\\Winlator\\Storm4",
                  "D:\\Games\\SteamLibrary\\steamapps\\common\\NARUTO SHIPPUDEN Ultimate Ninja STORM 4",
                  "C:\\Program Files (x86)\\Steam\\steamapps\\common\\NARUTO SHIPPUDEN Ultimate Ninja STORM 4"
                ];
                const presetChoice = window.prompt(`Choose Game Folder Path Preset (1-3) or type custom path:\n\n1. ${presets[0]}\n2. ${presets[1]}\n3. ${presets[2]}`, "1");
                if (presetChoice) {
                  let chosenPath = presetChoice;
                  if (presetChoice === "1") chosenPath = presets[0];
                  else if (presetChoice === "2") chosenPath = presets[1];
                  else if (presetChoice === "3") chosenPath = presets[2];
                  
                  if (activeTab === "Connections") {
                    setStormConnectionsPath(chosenPath);
                  } else {
                    setStorm4Path(chosenPath);
                  }
                  addLog(`Game folder root updated to: ${chosenPath}`);
                }
              }}
              className="px-2 py-0.5 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 border border-[#9c9c9c] rounded-sm text-[10px] font-bold shrink-0 shadow-xs cursor-pointer select-none"
            >
              Pilih Folder
            </button>
          </div>

          <div className="flex-1 w-full flex items-center gap-1.5 bg-white border border-[#ADADAD] p-1.5 rounded-sm shadow-inner">
            <span className="font-bold text-red-800 shrink-0 select-none">Mods Folder:</span>
            <input 
              type="text" 
              value={modStoragePath} 
              onChange={(e) => setModStoragePath(e.target.value)}
              className="w-full bg-transparent border-none text-[10px] font-mono focus:outline-hidden text-gray-800 p-0"
              placeholder="Path to mods staging storage"
            />
            <button 
              onClick={() => {
                const presets = [
                  "C:\\Program Files\\NSCModManagerLite\\CustomMods",
                  "Z:\\storage\\emulated\\0\\Winlator\\CustomMods",
                  "D:\\Games\\NSCModManager\\Mods"
                ];
                const presetChoice = window.prompt(`Choose Mods Folder Path Preset (1-3) or type custom path:\n\n1. ${presets[0]}\n2. ${presets[1]}\n3. ${presets[2]}`, "1");
                if (presetChoice) {
                  let chosenPath = presetChoice;
                  if (presetChoice === "1") chosenPath = presets[0];
                  else if (presetChoice === "2") chosenPath = presets[1];
                  else if (presetChoice === "3") chosenPath = presets[2];
                  setModStoragePath(chosenPath);
                  addLog(`Mods storage directory updated to: ${chosenPath}`);
                }
              }}
              className="px-2 py-0.5 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 border border-[#9c9c9c] rounded-sm text-[10px] font-bold shrink-0 shadow-xs cursor-pointer select-none"
            >
              Pilih Folder
            </button>
          </div>
        </div>

        {/* Main WinForms Content Splitter */}
        <div className="p-4 grid grid-cols-12 gap-4">
          
          {/* Left Column - Installed Mods List (8 cols) */}
          <div className="col-span-8 flex flex-col gap-2">
            <div className="text-xs font-bold text-gray-600 flex items-center justify-between">
              <span>Active Mods List (Manage Load Order)</span>
              <span className="text-[10px] font-normal text-gray-500">Enable/disable or move up/down</span>
            </div>

            <div className="flex gap-2">
              {/* ListView-like Grid */}
              <div className="flex-1 bg-white border border-[#ADADAD] h-64 overflow-y-auto rounded-sm shadow-xs text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#E1E1E1] border-b border-[#ADADAD] text-[10px] text-gray-600 font-bold sticky top-0">
                      <th className="p-2 border-r border-[#ADADAD] w-12 text-center">State</th>
                      <th className="p-2 border-r border-[#ADADAD]">Mod Title</th>
                      <th className="p-2 border-r border-[#ADADAD] w-20 text-center">Version</th>
                      <th className="p-2">Author</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMods.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-gray-400 font-medium">
                          No mods installed for this game yet.<br />Drag a .nscmod file here!
                        </td>
                      </tr>
                    ) : (
                      filteredMods.map((mod) => (
                        <tr 
                          key={mod.id} 
                          onClick={() => setSelectedModId(mod.id)}
                          className={`border-b border-gray-200 cursor-pointer transition-all ${
                            selectedModId === mod.id ? "bg-blue-50 hover:bg-blue-100" : "hover:bg-gray-50"
                          } ${!mod.enabled ? "opacity-60" : ""}`}
                        >
                          <td className="p-2 border-r border-gray-200 text-center" onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="checkbox" 
                              checked={mod.enabled} 
                              onChange={() => handleToggleMod(mod.id)}
                              className="w-3.5 h-3.5 accent-red-600 cursor-pointer"
                            />
                          </td>
                          <td className="p-2 border-r border-gray-200 font-medium truncate max-w-[200px]">
                            {mod.name}
                          </td>
                          <td className="p-2 border-r border-gray-200 text-center font-mono text-[10px] text-gray-500">
                            {mod.version}
                          </td>
                          <td className="p-2 truncate text-gray-500 max-w-[100px]">
                            {mod.author}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Side Operations Buttons */}
              <div className="flex flex-col gap-2 w-14">
                <button 
                  onClick={handleInstallClick}
                  title="Import Mod Package File"
                  className="p-2.5 bg-[#E1E1E1] hover:bg-gray-300 text-gray-800 border border-[#ADADAD] rounded-sm flex flex-col items-center justify-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs"
                >
                  <Plus className="w-5 h-5 text-green-600" />
                  <span className="text-[9px] font-bold">Add</span>
                </button>
                <button 
                  onClick={handleMoveUp}
                  disabled={!selectedModId}
                  title="Move Mod Up in Load Order"
                  className="p-2.5 bg-[#E1E1E1] hover:bg-gray-300 disabled:opacity-40 text-gray-800 border border-[#ADADAD] rounded-sm flex flex-col items-center justify-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs"
                >
                  <ChevronUp className="w-5 h-5 text-gray-700" />
                  <span className="text-[9px] font-bold">Up</span>
                </button>
                <button 
                  onClick={handleMoveDown}
                  disabled={!selectedModId}
                  title="Move Mod Down in Load Order"
                  className="p-2.5 bg-[#E1E1E1] hover:bg-gray-300 disabled:opacity-40 text-gray-800 border border-[#ADADAD] rounded-sm flex flex-col items-center justify-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs"
                >
                  <ChevronDown className="w-5 h-5 text-gray-700" />
                  <span className="text-[9px] font-bold">Down</span>
                </button>
                <button 
                  onClick={() => {
                    if (selectedModId) {
                      const mod = mods.find(m => m.id === selectedModId);
                      if (mod && window.confirm(`Delete installed mod '${mod.name}' files permanently?`)) {
                        setMods(prev => prev.filter(m => m.id !== selectedModId));
                        setSelectedModId(null);
                        addLog(`Permanently uninstalled mod: ${mod.name}`);
                      }
                    }
                  }}
                  disabled={!selectedModId}
                  title="Uninstall Selected Mod"
                  className="p-2.5 bg-[#E1E1E1] hover:bg-gray-300 disabled:opacity-40 text-gray-800 border border-[#ADADAD] rounded-sm flex flex-col items-center justify-center gap-1 cursor-pointer transition-all active:scale-95 shadow-xs"
                >
                  <Trash2 className="w-5 h-5 text-red-600" />
                  <span className="text-[9px] font-bold">Del</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Tabs: Character Roster vs Modding API Plugins (4 cols) */}
          <div className="col-span-4 flex flex-col gap-2">
            {/* Tabs Selector */}
            <div className="flex border-b border-[#ADADAD] gap-1 text-[10px] font-bold">
              <button
                onClick={() => setRightPanelTab("plugins")}
                className={`flex-1 py-1 px-1 border-t border-x rounded-t-sm transition-all text-center cursor-pointer select-none ${
                  rightPanelTab === "plugins"
                    ? "border-t-red-600 border-x-[#ADADAD] bg-white text-red-700 font-bold"
                    : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-200/50 bg-gray-100"
                }`}
              >
                🔌 Plugins API
              </button>
              <button
                onClick={() => setRightPanelTab("roster")}
                className={`flex-1 py-1 px-1 border-t border-x rounded-t-sm transition-all text-center cursor-pointer select-none ${
                  rightPanelTab === "roster"
                    ? "border-t-red-600 border-x-[#ADADAD] bg-white text-red-700 font-bold"
                    : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-200/50 bg-gray-100"
                }`}
              >
                👥 Active Roster
              </button>
            </div>

            {/* Tab Contents */}
            <div className="bg-white border border-[#ADADAD] h-60 overflow-y-auto rounded-sm shadow-xs p-2 text-xs flex flex-col gap-1.5">
              {rightPanelTab === "roster" ? (
                roster.map((char) => (
                  <label 
                    key={char.id}
                    className="flex items-center gap-2 py-1 px-1.5 hover:bg-gray-50 rounded cursor-pointer select-none border-b border-gray-100 last:border-b-0"
                  >
                    <input 
                      type="checkbox" 
                      checked={char.enabled}
                      onChange={() => handleToggleRoster(char.id)}
                      className="w-3.5 h-3.5 accent-red-600 cursor-pointer"
                    />
                    <span className={`text-[11px] font-medium ${!char.enabled ? "text-gray-400 line-through" : "text-gray-700"}`}>
                      {char.name}
                    </span>
                  </label>
                ))
              ) : (
                <div className="flex flex-col gap-1.5">
                  <div className="text-[10px] text-gray-500 leading-normal border-b border-gray-100 pb-1 font-semibold">
                    Toggle active Modding API hook libraries to auto-inject:
                  </div>
                  {plugins.map((plugin) => (
                    <div 
                      key={plugin.id}
                      className="p-1 border border-gray-200 hover:border-gray-300 rounded bg-gray-50/50 flex flex-col gap-0.5"
                    >
                      <label className="flex items-center gap-1.5 cursor-pointer font-bold text-gray-800">
                        <input 
                          type="checkbox" 
                          checked={plugin.enabled}
                          onChange={() => {
                            setPlugins(prev => prev.map(p => p.id === plugin.id ? { ...p, enabled: !p.enabled } : p));
                            addLog(`${plugin.enabled ? 'Deactivated' : 'Activated'} Plugin: ${plugin.name}`);
                          }}
                          className="w-3.5 h-3.5 accent-red-600 cursor-pointer"
                        />
                        <span className="text-[10px] font-semibold truncate max-w-[105px]">{plugin.name.split(" ")[0]}</span>
                        <span className="text-[8px] bg-red-100 text-red-800 border border-red-200 px-1 rounded ml-auto scale-90">
                          {plugin.category}
                        </span>
                      </label>
                      <span className="text-[9px] text-gray-400 leading-tight">
                        {plugin.description}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* System Console / Debug Log Panel */}
        <div className="px-4 pb-4">
          <div className="text-xs font-bold text-gray-700 mb-1 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-gray-500" /> System Console Output / Debug Log
          </div>
          <div className="bg-black text-green-400 font-mono text-[11px] p-3 rounded h-32 overflow-y-auto border border-[#ADADAD] shadow-inner leading-relaxed">
            {logs.map((log, index) => (
              <div key={index}>{log}</div>
            ))}
            <div ref={logEndRef} />
          </div>
        </div>

        {/* Compilation progress & Actions Panel */}
        <div className="bg-[#E1E1E1] border-t border-[#ADADAD] p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={handleCompile}
              disabled={isCompiling}
              className="px-5 py-2.5 bg-red-700 hover:bg-red-800 disabled:opacity-50 text-white font-bold text-xs rounded-sm shadow-xs flex items-center gap-2 cursor-pointer transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" /> 
              {compileOnly ? "Compile Only" : "Compile Mods and Launch Game"}
            </button>

            <button 
              onClick={handleClearAll}
              className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold text-xs border border-[#ADADAD] rounded-sm cursor-pointer transition-all active:scale-95 shadow-xs"
            >
              🧹 Clear All Mods
            </button>

            {/* Compile Only Toggle checkbox */}
            <label className="flex items-center gap-2 text-[11px] font-bold text-gray-700 cursor-pointer select-none ml-2 border border-dashed border-[#ADADAD] px-2.5 py-1.5 rounded-sm bg-white/50 hover:bg-white transition-all">
              <input 
                type="checkbox" 
                checked={compileOnly}
                onChange={(e) => {
                  setCompileOnly(e.target.checked);
                  addLog(`Compilation mode updated: [Compile Only = ${e.target.checked}]`);
                }}
                className="w-3.5 h-3.5 accent-red-700 cursor-pointer"
              />
              <span>Compile Only (No Launch)</span>
            </label>
          </div>

          {/* Progress Bar Container */}
          <div className="flex-1 w-full md:max-w-[180px] flex flex-col gap-1">
            <div className="flex justify-between text-[10px] font-semibold text-gray-500">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-300 h-3 rounded-sm overflow-hidden shadow-inner border border-[#ADADAD]">
              <div 
                className="bg-gradient-to-r from-red-600 to-red-800 h-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Simulator Settings Dialog Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded shadow-2xl border-2 border-red-800 max-w-md w-full overflow-hidden font-sans text-gray-800">
            <div className="bg-gradient-to-r from-red-700 to-red-900 text-white px-3 py-2 text-sm font-bold flex justify-between items-center">
              <span>Configuration Settings</span>
              <button onClick={() => setShowSettings(false)} className="text-white hover:text-red-200 text-lg">×</button>
            </div>
            <div className="p-4 flex flex-col gap-3 text-xs">
              <div>
                <label className="block font-bold text-gray-600 mb-1">Storm 4 Game Directory:</label>
                <input 
                  type="text" 
                  value={storm4Path} 
                  onChange={(e) => setStorm4Path(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded font-mono text-[11px] bg-gray-50"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-600 mb-1">Storm Connections Game Directory:</label>
                <input 
                  type="text" 
                  value={stormConnectionsPath} 
                  onChange={(e) => setStormConnectionsPath(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded font-mono text-[11px] bg-gray-50"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-600 mb-1">Custom Mods Storage Directory:</label>
                <input 
                  type="text" 
                  value={modStoragePath} 
                  onChange={(e) => setModStoragePath(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded font-mono text-[11px] bg-gray-50"
                />
              </div>
              <div className="bg-gray-100 p-2.5 rounded border border-gray-200 flex flex-col gap-1">
                <span className="font-bold text-gray-700">DPI Awareness (Wine-Friendly Mode):</span>
                <div className="flex gap-4 mt-1">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input 
                      type="radio" 
                      name="dpi" 
                      checked={dpiMode === "System"} 
                      onChange={() => setDpiMode("System")}
                      className="accent-red-700"
                    /> System-Defined (Stable)
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input 
                      type="radio" 
                      name="dpi" 
                      checked={dpiMode === "None"} 
                      onChange={() => setDpiMode("None")}
                      className="accent-red-700"
                    /> Unaware / GDI Only
                  </label>
                </div>
                <p className="text-[10px] text-gray-500 mt-1">
                  *Per-Monitor V2 is strictly avoided to prevent layout flickering and Winlator container rendering bugs.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 p-3 border-t border-gray-200 flex justify-end gap-2">
              <button 
                onClick={() => {
                  setShowSettings(false);
                  addLog("Configuration Settings successfully saved and applied.");
                }} 
                className="px-4 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-bold cursor-pointer"
              >
                Save
              </button>
              <button 
                onClick={() => setShowSettings(false)} 
                className="px-4 py-1.5 bg-gray-200 hover:bg-gray-300 rounded text-xs text-gray-700 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simulator About Dialog Modal */}
      {showAbout && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded shadow-2xl border-2 border-red-800 max-w-sm w-full overflow-hidden font-sans text-gray-800">
            <div className="bg-gradient-to-r from-red-700 to-red-900 text-white px-3 py-2 text-sm font-bold flex justify-between items-center">
              <span>About NSC Mod Manager Lite</span>
              <button onClick={() => setShowAbout(false)} className="text-white hover:text-red-200 text-lg">×</button>
            </div>
            <div className="p-4 flex flex-col gap-2.5 text-xs">
              <h3 className="text-sm font-bold text-red-700">NSC Mod Manager Lite</h3>
              <p className="text-gray-500">Version 1.0.0 (Winlator-Optimized Edition)</p>
              <p className="text-gray-700 leading-relaxed">
                An independent, high-performance C# Windows Forms application custom designed to run flawlessly inside Wine and Android Winlator containers.
              </p>
              <div className="border-t border-gray-200 pt-2.5 mt-1">
                <span className="font-bold block mb-1">Architecture details:</span>
                <ul className="list-disc pl-4 text-gray-500 flex flex-col gap-1">
                  <li>Runtime: .NET Framework 4.8</li>
                  <li>CPU Target: x86 (32-bit Assembly)</li>
                  <li>Rendering: Pure GDI+ (Zero DirectX dependency)</li>
                  <li>Integrations: Pure BCL ZipFile APIs</li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-100 p-3 border-t border-gray-200 flex justify-end">
              <button 
                onClick={() => setShowAbout(false)} 
                className="px-4 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
