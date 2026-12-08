"use client";

import { useSyncExternalStore } from "react";
import { OUTFITS, UPGRADES, sumPerks, type Species } from "./data";

export interface Save {
  v: 1;
  created: boolean;
  name: string;
  title: string;
  memberNo: string;
  species: Species;
  furry: boolean;
  furColor: string;
  hairColor: string;
  eyeColor: string;
  coins: number;
  xp: number;
  visits: number;
  bestScore: number;
  outfit: string;
  ownedOutfits: string[];
  acc: string;
  ownedAcc: string[];
  skin: string;
  ownedSkins: string[];
  upgrades: string[];
  ownedStickers: string[];
  stickers: string[];
  discovered: Record<string, number>;
  muted: boolean;
}

export const DEFAULT_SAVE: Save = {
  v: 1,
  created: false,
  name: "",
  title: "Art Enjoyer",
  memberNo: "0000-0000",
  species: "cat",
  furry: false,
  furColor: "#ff8fc7",
  hairColor: "#ff2e93",
  eyeColor: "#7a3cff",
  coins: 50,
  xp: 0,
  visits: 0,
  bestScore: 0,
  outfit: "hoodie",
  ownedOutfits: ["hoodie"],
  acc: "none",
  ownedAcc: ["none"],
  skin: "paper",
  ownedSkins: ["paper"],
  upgrades: [],
  ownedStickers: [],
  stickers: [],
  discovered: {},
  muted: false,
};

const KEY = "meowseum-save-v1";
let state: Save = DEFAULT_SAVE;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT_SAVE, ...(JSON.parse(raw) as Partial<Save>) };
  } catch {
    state = DEFAULT_SAVE;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): Save {
  if (!loaded) load();
  return state;
}

function getServerSnapshot(): Save {
  return DEFAULT_SAVE;
}

export function update(fn: (s: Save) => Save) {
  state = fn(getSnapshot());
  localStorage.setItem(KEY, JSON.stringify(state));
  for (const l of listeners) l();
}

export function resetSave() {
  localStorage.removeItem(KEY);
  state = DEFAULT_SAVE;
  for (const l of listeners) l();
}

export function useSave(): Save {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** True once the client snapshot is active (false during SSR + hydration pass). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function activePerks(s: Save) {
  const outfit = OUTFITS.find((o) => o.id === s.outfit);
  const ups = UPGRADES.filter((u) => s.upgrades.includes(u.id));
  return sumPerks([outfit?.perks ?? {}, ...ups.map((u) => u.perks)]);
}

/** Loyalty multiplier: every visit stacks +8%, capped at x3. */
export function loyalty(visits: number): number {
  return Math.min(3, 1 + visits * 0.08);
}
