/** A portable foley score. Times are milliseconds from the start of one loop. */
export type FoleyMaterial =
  | "brass"
  | "glass"
  | "ceramic"
  | "wood"
  | "stone"
  | "steel"
  | "plastic"
  | "shutter"
  | "keys"
  | "keycap"
  | "switch"
  | "ratchet"
  | "bearing"
  | "paper"
  | "leaf"
  | "cloth"
  | "leather"
  | "graphite"
  | "air"
  | "engine"
  | "heartbeat"
  | "rubber"
  | "bass"
  | "water"
  | "spark"
  | "string";

export interface FoleyContact {
  at: number;
  length: number;
  force: number;
  type: "strike" | "release" | "brush";
}

export interface FoleyRecipe {
  version: 1;
  seed: number;
  material: FoleyMaterial;
  duration: number;
  /** Acoustic time scale. Earlier recipes omit it and retain their original decay. */
  timeScale?: number;
  events: FoleyContact[];
  /** Evenly spaced azimuth samples across one loop, from -1 (left) to +1. */
  pan: number[];
}
