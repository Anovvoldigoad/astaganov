export interface CsharpFile {
  name: string;
  path: string;
  content: string;
  category: "Forms" | "Core" | "Properties" | "Root";
}

export interface SimulatedMod {
  id: string;
  name: string;
  author: string;
  version: string;
  description: string;
  compatibleGame: "Storm4" | "StormConnections" | "Both";
  enabled: boolean;
  files: string[];
}

export interface Character {
  name: string;
  enabled: boolean;
  id: string;
}
