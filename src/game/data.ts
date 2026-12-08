export type Species = "cat" | "fox" | "bunny" | "wolf" | "panda";
export type Lane = "wall" | "floor";

export interface Perks {
  coinMult?: number; // additive, 0.2 = +20%
  xpMult?: number;
  window?: number; // extra ms on the hit window
  shield?: number; // hazard hits forgiven per visit
  classified?: number; // additive chance of classified exhibits
}

export interface Exhibit {
  id: string;
  name: string;
  emoji: string;
  lane: Lane;
  classified: boolean;
  minTier: number;
  coins: number;
  xp: number;
  blurb: string;
}

export interface Hazard {
  id: string;
  name: string;
  emoji: string;
  lane: Lane;
}

export interface Tier {
  name: string;
  jp: string;
  xp: number;
  classified: number;
  color: string;
}

export interface Outfit {
  id: string;
  name: string;
  price: number;
  minTier: number;
  perks: Perks;
  blurb: string;
}

export interface Accessory {
  id: string;
  name: string;
  price: number;
  minTier: number;
}

export interface CardSkin {
  id: string;
  name: string;
  price: number;
  minTier: number;
}

export interface Upgrade {
  id: string;
  name: string;
  price: number;
  minTier: number;
  perks: Perks;
  blurb: string;
}

export const SPECIES: { id: Species; name: string; jp: string }[] = [
  { id: "cat", name: "Neko", jp: "ねこ" },
  { id: "fox", name: "Kitsune", jp: "きつね" },
  { id: "bunny", name: "Usagi", jp: "うさぎ" },
  { id: "wolf", name: "Ookami", jp: "おおかみ" },
  { id: "panda", name: "Panda", jp: "パンダ" },
];

export const FUR_COLORS = ["#ff8fc7", "#ffb347", "#f7f3ea", "#8a8fa8", "#2b2233", "#b98cff", "#7ee8fa", "#ffe45c"];
export const HAIR_COLORS = ["#ff2e93", "#21d4fd", "#ffe600", "#7a3cff", "#1a1a2e", "#ff6b2c", "#3cff8a", "#ffffff"];
export const EYE_COLORS = ["#7a3cff", "#00b3ff", "#ff2e93", "#14c46c", "#ffb300", "#ff3b30"];

export const TIERS: Tier[] = [
  { name: "PAPER", jp: "紙", xp: 0, classified: 0, color: "#f2efe6" },
  { name: "BRONZE", jp: "銅", xp: 150, classified: 0.07, color: "#d98c4a" },
  { name: "CHROME", jp: "クローム", xp: 500, classified: 0.11, color: "#c9d6ff" },
  { name: "HOLO", jp: "ホロ", xp: 1100, classified: 0.15, color: "#9effe9" },
  { name: "GOLDEN FLOWER", jp: "金の花", xp: 2000, classified: 0.19, color: "#ffd23f" },
  { name: "∞ SUPERFLAT", jp: "無限", xp: 3400, classified: 0.25, color: "#ff2e93" },
];

export function tierIndex(xp: number): number {
  let t = 0;
  for (let i = 0; i < TIERS.length; i++) if (xp >= TIERS[i].xp) t = i;
  return t;
}

export const EXHIBITS: Exhibit[] = [
  // --- normal museum stuff ---
  { id: "amphora", name: "Greek Amphora", emoji: "🏺", lane: "floor", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "A jug. A very old jug." },
  { id: "moai", name: "Big Stone Head (Replica)", emoji: "🗿", lane: "floor", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "He has seen things." },
  { id: "starry", name: "Starry-ish Night", emoji: "🌌", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Swirly. Moody. Priceless." },
  { id: "portrait", name: "Lady Smiling Mysteriously", emoji: "🖼️", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Her eyes follow you. Rude." },
  { id: "bones", name: "T. rex Skeleton (Very Dead)", emoji: "🦴", lane: "floor", classified: false, minTier: 0, coins: 6, xp: 9, blurb: "Totally, definitely, extremely dead." },
  { id: "urn", name: "Canopic Urn", emoji: "⚱️", lane: "floor", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Do not open. Seriously." },
  { id: "meteor", name: "Meteorite Chunk", emoji: "☄️", lane: "floor", classified: false, minTier: 0, coins: 6, xp: 9, blurb: "Fell from space. Landed in gift shop." },
  { id: "ammonite", name: "Ammonite Fossil", emoji: "🐚", lane: "floor", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Ancient spiral snack." },
  { id: "katana", name: "Edo Period Katana", emoji: "🗡️", lane: "wall", classified: false, minTier: 0, coins: 6, xp: 9, blurb: "Sharp enough to cut a vibe." },
  { id: "wave", name: "The Big Wave Print", emoji: "🌊", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Surf's up, 1831." },
  { id: "sunflowers", name: "Sunflowers (Not Those Ones)", emoji: "🌻", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Smiling at you. Superflat-adjacent." },
  { id: "teapot", name: "Jade Teapot", emoji: "🫖", lane: "floor", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Still warm. Nobody knows why." },
  { id: "map", name: "Pirate Map (Authentic?)", emoji: "🗺️", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "X marks the gift shop." },
  { id: "crown", name: "Crown Jewels (Replica)", emoji: "👑", lane: "floor", classified: false, minTier: 0, coins: 7, xp: 10, blurb: "The real ones are in the vault. Probably." },
  { id: "owl", name: "Taxidermy Owl", emoji: "🦉", lane: "floor", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Blinked once. Staff deny it." },
  { id: "mammoth", name: "Mammoth Tusk", emoji: "🦣", lane: "floor", classified: false, minTier: 0, coins: 6, xp: 9, blurb: "Ice age bling." },
  { id: "mask", name: "Venetian Mask", emoji: "🎭", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Party mode since 1700." },
  { id: "scroll", name: "Ancient Scroll", emoji: "📜", lane: "wall", classified: false, minTier: 0, coins: 5, xp: 8, blurb: "Terms & conditions, circa 300 BC." },

  // --- classified: under-the-counter wing ---
  { id: "nessie", name: "Loch Ness Monster", emoji: "🦕", lane: "floor", classified: true, minTier: 1, coins: 60, xp: 40, blurb: "Lives in the basement aquarium. Loves snacks." },
  { id: "bigfoot", name: "Bigfoot (Live, Shy)", emoji: "🦶", lane: "floor", classified: true, minTier: 1, coins: 60, xp: 40, blurb: "Only the foot fits in the frame." },
  { id: "mothman", name: "Mothman", emoji: "🦋", lane: "wall", classified: true, minTier: 1, coins: 60, xp: 40, blurb: "Attracted to the exit sign." },
  { id: "trex", name: "LIVE T. rex — DO NOT TAP GLASS", emoji: "🦖", lane: "floor", classified: true, minTier: 2, coins: 90, xp: 55, blurb: "Not dead. Never was. Big mad." },
  { id: "alien", name: "Area 51 Intern", emoji: "👽", lane: "floor", classified: true, minTier: 2, coins: 90, xp: 55, blurb: "On a work-exchange program." },
  { id: "ufo", name: "UFO Wreckage (Mint)", emoji: "🛸", lane: "wall", classified: true, minTier: 2, coins: 90, xp: 55, blurb: "Has 2 previous owners." },
  { id: "grail", name: "The Holy Grail", emoji: "🏆", lane: "floor", classified: true, minTier: 3, coins: 130, xp: 70, blurb: "Choose wisely. Dishwasher safe." },
  { id: "mermaid", name: "Mermaid (Unionized)", emoji: "🧜", lane: "floor", classified: true, minTier: 3, coins: 130, xp: 70, blurb: "Breaks at 2pm. Respect it." },
  { id: "moonset", name: "Moon Landing Soundstage", emoji: "🎬", lane: "wall", classified: true, minTier: 3, coins: 130, xp: 70, blurb: "Quiet on set. Rolling." },
  { id: "ark", name: "Ark of the Covenant", emoji: "📦", lane: "floor", classified: true, minTier: 4, coins: 180, xp: 90, blurb: "Do NOT look at it. You looked at it." },
  { id: "atlantis", name: "Trident of Atlantis", emoji: "🔱", lane: "wall", classified: true, minTier: 4, coins: 180, xp: 90, blurb: "Smells faintly of sea salt." },
  { id: "lizard", name: "Lizard Senator", emoji: "🦎", lane: "floor", classified: true, minTier: 4, coins: 180, xp: 90, blurb: "Voted against the heat lamp tax." },
  { id: "elvis", name: "Elvis (Alive, Snacking)", emoji: "🕺", lane: "floor", classified: true, minTier: 4, coins: 180, xp: 90, blurb: "Has not left the building." },
  { id: "birds", name: "Birds Aren't Real (Drone #4)", emoji: "🐦", lane: "wall", classified: true, minTier: 5, coins: 250, xp: 120, blurb: "Battery at 12%." },
  { id: "timemachine", name: "Working Time Machine", emoji: "⏳", lane: "floor", classified: true, minTier: 5, coins: 250, xp: 120, blurb: "You already saw this. Tomorrow." },
  { id: "stone", name: "Philosopher's Stone", emoji: "💎", lane: "floor", classified: true, minTier: 5, coins: 250, xp: 120, blurb: "Turns lead into merch." },
  { id: "bigbang", name: "The Big Bang (Original)", emoji: "💥", lane: "wall", classified: true, minTier: 5, coins: 250, xp: 120, blurb: "First edition. Slight wear." },
];

export const HAZARDS: Hazard[] = [
  { id: "noflash", name: "NO FLASH", emoji: "🚫", lane: "wall" },
  { id: "guard", name: "SECURITY", emoji: "💂", lane: "floor" },
];

export const OUTFITS: Outfit[] = [
  { id: "hoodie", name: "Museum Hoodie", price: 0, minTier: 0, perks: {}, blurb: "Comfy. Gift shop exclusive." },
  { id: "racer", name: "MACH Racer Suit", price: 120, minTier: 0, perks: { xpMult: 0.15 }, blurb: "Go go go! +15% XP" },
  { id: "napoleon", name: "Napoleon's Bicorne Coat", price: 250, minTier: 1, perks: { coinMult: 0.25 }, blurb: "Imperial tax. +25% coins" },
  { id: "samurai", name: "Samurai O-Yoroi", price: 320, minTier: 1, perks: { window: 35 }, blurb: "Zen timing. Wider hit window" },
  { id: "ninja", name: "Shadow Ninja", price: 300, minTier: 2, perks: { shield: 1, window: 15 }, blurb: "Sneak past 1 guard" },
  { id: "knight", name: "Gothic Plate Armor", price: 450, minTier: 2, perks: { shield: 3 }, blurb: "Tanks 3 security hits" },
  { id: "viking", name: "Viking Raider", price: 420, minTier: 2, perks: { coinMult: 0.15, xpMult: 0.15 }, blurb: "Horns are inaccurate. We don't care" },
  { id: "pharaoh", name: "Pharaoh Regalia", price: 600, minTier: 3, perks: { classified: 0.06 }, blurb: "Knows where the vault is. +6% classified" },
  { id: "astronaut", name: "Apollo-ish Spacesuit", price: 700, minTier: 3, perks: { classified: 0.04, xpMult: 0.2 }, blurb: "Was there. Or was it? +20% XP" },
  { id: "mecha", name: "Mecha Pilot Plugsuit", price: 1000, minTier: 4, perks: { window: 25, coinMult: 0.3 }, blurb: "Sync rate 400%" },
  { id: "flowerking", name: "Superflat Sovereign", price: 2000, minTier: 5, perks: { coinMult: 0.4, xpMult: 0.4, classified: 0.08, window: 20, shield: 1 }, blurb: "Everything. Smiling. Forever." },
];

export const ACCESSORIES: Accessory[] = [
  { id: "none", name: "Nothing", price: 0, minTier: 0 },
  { id: "shutter", name: "Shutter Shades", price: 60, minTier: 0 },
  { id: "heart", name: "Heart Shades", price: 60, minTier: 0 },
  { id: "chain", name: "Chunky Gold Chain", price: 150, minTier: 1 },
  { id: "halo", name: "Flower Halo", price: 300, minTier: 3 },
];

export const CARD_SKINS: CardSkin[] = [
  { id: "paper", name: "Paper Stub", price: 0, minTier: 0 },
  { id: "checker", name: "Racing Checker", price: 80, minTier: 0 },
  { id: "chrome", name: "Liquid Chrome", price: 150, minTier: 1 },
  { id: "dropout", name: "Graduation Purple", price: 260, minTier: 1 },
  { id: "holo", name: "Holo Rainbow", price: 350, minTier: 2 },
  { id: "flowers", name: "Smiling Flowers", price: 500, minTier: 3 },
  { id: "galaxy", name: "Vault Galaxy", price: 800, minTier: 4 },
  { id: "gold", name: "Golden Ticket", price: 1500, minTier: 5 },
];

export const UPGRADES: Upgrade[] = [
  { id: "stripe", name: "Magnetic Stripe+", price: 100, minTier: 0, perks: { coinMult: 0.1 }, blurb: "+10% coins" },
  { id: "uv", name: "UV Secret Strip", price: 220, minTier: 1, perks: { classified: 0.04 }, blurb: "+4% classified sightings" },
  { id: "seal", name: "Hologram Seal", price: 250, minTier: 1, perks: { window: 20 }, blurb: "Wider timing window" },
  { id: "chip", name: "Diamond Chip", price: 400, minTier: 2, perks: { xpMult: 0.2 }, blurb: "+20% XP" },
  { id: "insurance", name: "Insurance Clause", price: 350, minTier: 2, perks: { shield: 1 }, blurb: "Forgive 1 security hit" },
  { id: "black", name: "Black Card Lacquer", price: 900, minTier: 3, perks: { classified: 0.07, coinMult: 0.15 }, blurb: "+7% classified, +15% coins" },
];

export const STICKERS = ["🌸", "🍄", "💀", "⭐", "🐱", "🦊", "🐰", "🔥", "💖", "🏁", "🌈", "👁️"];
export const STICKER_PRICE = 20;

export const HYPE = ["SUPERFLAT!!", "GO GO GO!!", "MEOW-VELOUS", "CURATOR MODE", "ART ATTACK", "MACH 5 MEOW", "FLOWER POWER", "VIP ENERGY", "スゴイ!!", "かわいい!!", "最高!!"];

export function sumPerks(list: Perks[]): Required<Perks> {
  const out: Required<Perks> = { coinMult: 0, xpMult: 0, window: 0, shield: 0, classified: 0 };
  for (const p of list) {
    out.coinMult += p.coinMult ?? 0;
    out.xpMult += p.xpMult ?? 0;
    out.window += p.window ?? 0;
    out.shield += p.shield ?? 0;
    out.classified += p.classified ?? 0;
  }
  return out;
}

export function perkLabel(p: Perks): string {
  const parts: string[] = [];
  if (p.coinMult) parts.push(`+${Math.round(p.coinMult * 100)}% 🌸`);
  if (p.xpMult) parts.push(`+${Math.round(p.xpMult * 100)}% XP`);
  if (p.window) parts.push(`+${p.window}ms timing`);
  if (p.shield) parts.push(`🛡️×${p.shield}`);
  if (p.classified) parts.push(`+${Math.round(p.classified * 100)}% 👁️`);
  return parts.join(" · ") || "Pure drip";
}

export const exhibitById = new Map(EXHIBITS.map((e) => [e.id, e]));
