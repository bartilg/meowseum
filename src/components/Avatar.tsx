import { useId, type ReactNode } from "react";
import type { Species } from "@/game/data";

export interface AvatarLook {
  species: Species;
  furry: boolean;
  furColor: string;
  hairColor: string;
  eyeColor: string;
  outfit: string;
  acc: string;
}

const INK = "#111";
const SKIN = "#ffe3d3";
const PETAL = ["#ff2e93", "#ff8a00", "#ffe600", "#3cff8a", "#21d4fd", "#7a3cff"];

function MiniFlower({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {PETAL.map((c, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={r * 0.55} fill={c} stroke={INK} strokeWidth={1.2} />;
      })}
      <circle r={r * 0.7} fill="#ffe600" stroke={INK} strokeWidth={1.2} />
      <path d={`M${-r * 0.35} 0 Q0 ${r * 0.5} ${r * 0.35} 0`} stroke={INK} strokeWidth={1} fill="#d6004f" />
    </g>
  );
}

const mirror = (pts: string) =>
  pts
    .split(" ")
    .map((p) => {
      const [x, y] = p.split(",").map(Number);
      return `${200 - x},${y}`;
    })
    .join(" ");

function Ears({ species, color }: { species: Species; color: string }) {
  const inner = "#ffb3d1";
  const s = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
  if (species === "panda") {
    return (
      <g>
        <circle cx={58} cy={58} r={17} fill="#16131c" {...s} />
        <circle cx={142} cy={58} r={17} fill="#16131c" {...s} />
      </g>
    );
  }
  if (species === "bunny") {
    return (
      <g>
        <g transform="rotate(-14 78 40)">
          <ellipse cx={78} cy={8} rx={13} ry={40} fill={color} {...s} />
          <ellipse cx={78} cy={12} rx={6} ry={28} fill={inner} />
        </g>
        <g transform="rotate(22 122 40)">
          <ellipse cx={122} cy={8} rx={13} ry={40} fill={color} {...s} />
          <ellipse cx={122} cy={12} rx={6} ry={28} fill={inner} />
        </g>
      </g>
    );
  }
  const shapes: Record<Exclude<Species, "panda" | "bunny">, { outer: string; in: string; inColor: string }> = {
    cat: { outer: "56,74 54,16 94,50", in: "63,64 61,30 84,52", inColor: inner },
    fox: { outer: "54,76 40,2 96,48", in: "61,66 50,18 86,50", inColor: "#fff3e6" },
    wolf: { outer: "54,74 48,8 96,50", in: "62,64 55,24 86,52", inColor: "#e8e8f0" },
  };
  const e = shapes[species];
  return (
    <g>
      <polygon points={e.outer} fill={color} {...s} />
      <polygon points={e.in} fill={e.inColor} />
      <polygon points={mirror(e.outer)} fill={color} {...s} />
      <polygon points={mirror(e.in)} fill={e.inColor} />
      {species === "fox" && (
        <>
          <polygon points="44,12 40,2 52,8" fill="#2b2233" />
          <polygon points={mirror("44,12 40,2 52,8")} fill="#2b2233" />
        </>
      )}
    </g>
  );
}

function Tail({ species, color }: { species: Species; color: string }) {
  switch (species) {
    case "cat":
      return (
        <path d="M126 222 C182 222 186 168 166 148 C156 138 168 120 182 132" stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round">
          <animate attributeName="d" dur="1.6s" repeatCount="indefinite" values="M126 222 C182 222 186 168 166 148 C156 138 168 120 182 132;M126 222 C182 222 190 172 176 150 C170 136 186 126 194 140;M126 222 C182 222 186 168 166 148 C156 138 168 120 182 132" />
        </path>
      );
    case "fox":
    case "wolf":
      return (
        <g>
          <path d="M122 226 C178 238 204 178 182 128 C176 160 150 176 124 200 Z" fill={color} stroke={INK} strokeWidth={3} />
          <path d="M182 128 C190 146 188 160 182 170 C176 158 176 142 182 128 Z" fill={species === "fox" ? "#fff" : "#3a3550"} stroke={INK} strokeWidth={2} />
        </g>
      );
    case "bunny":
      return <circle cx={142} cy={226} r={16} fill="#fff" stroke={INK} strokeWidth={3} />;
    case "panda":
      return <circle cx={138} cy={232} r={11} fill="#16131c" stroke={INK} strokeWidth={3} />;
  }
}

interface OutfitArt {
  torso: string;
  sleeve: string;
  details?: ReactNode;
  hat?: ReactNode;
  over?: ReactNode; // drawn above ears (helmets, bubbles)
}

function outfitArt(id: string, uid: string): OutfitArt {
  const st = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
  switch (id) {
    case "racer":
      return {
        torso: "#fbfbff",
        sleeve: "#fbfbff",
        details: (
          <g>
            <path d="M66 176 L100 206 L134 176 L134 190 L100 220 L66 190 Z" fill="#ff2e2e" />
            <circle cx={100} cy={232} r={10} fill="#ffe600" {...st} />
            <text x={100} y={237} fontSize={13} textAnchor="middle" fontWeight={900} fill={INK}>M</text>
            <path d="M84 150 L100 162 L116 150" stroke="#ff2e2e" strokeWidth={6} fill="none" />
          </g>
        ),
        hat: (
          <g>
            <path d="M50 70 Q100 56 150 70 L150 80 Q100 66 50 80 Z" fill={INK} />
            <circle cx={80} cy={68} r={12} fill="#21d4fd" stroke="#fff" strokeWidth={4} />
            <circle cx={120} cy={68} r={12} fill="#21d4fd" stroke="#fff" strokeWidth={4} />
            <circle cx={76} cy={64} r={3} fill="#fff" />
            <circle cx={116} cy={64} r={3} fill="#fff" />
          </g>
        ),
      };
    case "napoleon":
      return {
        torso: "#1b2a6b",
        sleeve: "#1b2a6b",
        details: (
          <g>
            <path d="M84 150 L100 200 L116 150 Z" fill="#fff" />
            <path d="M74 156 L100 240 L126 156" stroke="#d9e2ff" strokeWidth={3} fill="none" />
            {[180, 196, 212, 228].map((y) => (
              <circle key={y} cx={100} cy={y} r={3.2} fill="#ffd23f" stroke={INK} strokeWidth={1} />
            ))}
            {[56, 120].map((x) => (
              <g key={x}>
                <rect x={x} y={150} width={24} height={9} rx={3} fill="#ffd23f" {...st} />
                {[0, 5, 10, 15, 20].map((d) => (
                  <line key={d} x1={x + 2 + d} y1={159} x2={x + 2 + d} y2={170} stroke="#ffd23f" strokeWidth={2.5} />
                ))}
              </g>
            ))}
            <rect x={86} y={146} width={28} height={8} fill="#d6002f" />
          </g>
        ),
        hat: (
          <g>
            <path d="M22 66 Q100 -22 178 66 Q100 40 22 66 Z" fill="#141424" {...st} />
            <path d="M22 66 Q100 40 178 66" stroke="#ffd23f" strokeWidth={5} fill="none" />
            <circle cx={100} cy={40} r={11} fill="#1d4dff" {...st} />
            <circle cx={100} cy={40} r={7} fill="#fff" />
            <circle cx={100} cy={40} r={3.5} fill="#ff2e2e" />
          </g>
        ),
      };
    case "samurai": {
      const rows = [158, 176, 194, 212, 230];
      return {
        torso: "#7a0e1a",
        sleeve: "#2a0b10",
        details: (
          <g>
            {rows.map((y, i) => (
              <g key={y}>
                <rect x={66} y={y} width={68} height={16} fill={i % 2 ? "#b3172b" : "#8c1020"} {...st} strokeWidth={2} />
                {[74, 86, 98, 110, 122].map((x) => (
                  <line key={x} x1={x} y1={y + 2} x2={x + 4} y2={y + 14} stroke="#ffd23f" strokeWidth={1.6} />
                ))}
              </g>
            ))}
            <rect x={40} y={152} width={26} height={44} rx={4} fill="#b3172b" {...st} />
            <rect x={134} y={152} width={26} height={44} rx={4} fill="#b3172b" {...st} />
            {[162, 174, 186].map((y) => (
              <g key={y}>
                <line x1={42} y1={y} x2={64} y2={y} stroke="#ffd23f" strokeWidth={2} />
                <line x1={136} y1={y} x2={158} y2={y} stroke="#ffd23f" strokeWidth={2} />
              </g>
            ))}
          </g>
        ),
        hat: (
          <g>
            <path d="M34 86 L50 60 L60 86 Z" fill="#b3172b" {...st} />
            <path d="M166 86 L150 60 L140 86 Z" fill="#b3172b" {...st} />
            <path d="M46 80 Q48 28 100 26 Q152 28 154 80 Z" fill="#5a0a14" {...st} />
            {[44, 54, 64].map((y) => (
              <path key={y} d={`M${52 - (y - 44) / 6} ${y + 6} Q100 ${y - 14} ${148 + (y - 44) / 6} ${y + 6}`} stroke="#ffd23f" strokeWidth={2} fill="none" />
            ))}
          </g>
        ),
        over: (
          <g>
            <path d="M100 46 C80 38 66 8 52 -10 C78 4 94 22 100 36 C106 22 122 4 148 -10 C134 8 120 38 100 46 Z" fill="#ffd23f" {...st} />
            <circle cx={100} cy={44} r={7} fill="#ff2e2e" {...st} strokeWidth={2} />
          </g>
        ),
      };
    }
    case "knight":
      return {
        torso: `url(#steel-${uid})`,
        sleeve: "#9aa3b5",
        details: (
          <g>
            <path d="M100 152 L100 246" stroke="#7b8498" strokeWidth={3} />
            <path d="M100 200 C88 186 76 196 86 208 L100 220 L114 208 C124 196 112 186 100 200 Z" fill="#ff2e93" {...st} strokeWidth={2} />
            <path d="M66 176 Q100 168 134 176" stroke="#7b8498" strokeWidth={3} fill="none" />
          </g>
        ),
        hat: (
          <g>
            <path d="M44 86 Q44 30 100 28 Q156 30 156 86 L142 86 Q140 50 100 48 Q60 50 58 86 Z" fill={`url(#steel-${uid})`} {...st} />
          </g>
        ),
        over: <path d="M100 30 C92 -4 132 -26 158 -14 C134 -8 118 8 112 30 Z" fill="#ff2e5b" {...st} />,
      };
    case "pharaoh":
      return {
        torso: "#fffaf0",
        sleeve: "#fffaf0",
        details: (
          <g>
            {[
              ["#ffd23f", 34],
              ["#1d4dff", 28],
              ["#ff2e2e", 22],
              ["#ffd23f", 16],
            ].map(([c, r]) => (
              <path key={String(r)} d={`M${100 - Number(r) - 20} 150 Q100 ${150 + Number(r) * 1.6} ${100 + Number(r) + 20} 150`} stroke={String(c)} strokeWidth={6} fill="none" />
            ))}
            <rect x={66} y={214} width={68} height={8} fill="#ffd23f" />
          </g>
        ),
        hat: (
          <g>
            <path d="M40 112 Q36 34 100 32 Q164 34 160 112 L172 176 L140 166 L142 100 Q100 72 58 100 L60 166 L28 176 Z" fill={`url(#nemes-${uid})`} {...st} />
            <path d="M94 50 Q100 36 106 50 L104 62 L96 62 Z" fill="#ffd23f" {...st} strokeWidth={2} />
          </g>
        ),
      };
    case "viking":
      return {
        torso: "#5a3b22",
        sleeve: "#5a3b22",
        details: (
          <g>
            <path d="M54 164 Q100 140 146 164 L150 196 Q100 176 50 196 Z" fill="#8b5a2b" {...st} />
            {[60, 74, 88, 102, 116, 130, 144].map((x) => (
              <circle key={x} cx={x} cy={160 - Math.abs(100 - x) * -0.15} r={8} fill="#efe1c6" {...st} strokeWidth={2} />
            ))}
            <rect x={66} y={222} width={68} height={8} fill={INK} />
            <rect x={94} y={220} width={12} height={12} fill="#ffd23f" {...st} strokeWidth={2} />
          </g>
        ),
        hat: (
          <g>
            <path d="M52 60 C28 56 14 28 22 4 C32 30 44 40 62 46 Z" fill="#fff8e1" {...st} />
            <path d="M148 60 C172 56 186 28 178 4 C168 30 156 40 138 46 Z" fill="#fff8e1" {...st} />
            <path d="M48 80 Q48 32 100 30 Q152 32 152 80 Z" fill="#9aa3b5" {...st} />
            <rect x={48} y={72} width={104} height={10} fill="#6b4a2b" {...st} strokeWidth={2} />
            <rect x={96} y={78} width={8} height={24} rx={3} fill="#9aa3b5" {...st} strokeWidth={2} />
          </g>
        ),
      };
    case "ninja":
      return {
        torso: "#1a1a2e",
        sleeve: "#1a1a2e",
        details: (
          <g>
            <path d="M80 150 L112 206 M120 150 L92 200" stroke="#3a3a5e" strokeWidth={4} />
            <rect x={64} y={204} width={72} height={12} fill="#ff2e5b" {...st} strokeWidth={2} />
            <path d="M126 210 L148 236 L138 240 L120 214 Z" fill="#ff2e5b" {...st} strokeWidth={2} />
          </g>
        ),
        hat: (
          <g>
            <path d="M150 74 C172 66 184 92 200 84 L196 94 C180 102 168 84 150 86 Z" fill="#ff2e5b" {...st} strokeWidth={2} />
            <path d="M48 72 Q100 60 152 72 L152 84 Q100 72 48 84 Z" fill="#ff2e5b" {...st} strokeWidth={2} />
            <rect x={86} y={63} width={28} height={13} rx={2} fill="#cfd6e4" {...st} strokeWidth={2} />
            <text x={100} y={74} fontSize={10} textAnchor="middle" fontWeight={900} fill={INK}>猫</text>
          </g>
        ),
      };
    case "astronaut":
      return {
        torso: "#f4f6ff",
        sleeve: "#f4f6ff",
        details: (
          <g>
            <rect x={80} y={180} width={40} height={28} rx={4} fill="#c9d1e6" {...st} />
            <circle cx={90} cy={190} r={4} fill="#ff2e2e" />
            <circle cx={102} cy={190} r={4} fill="#3cff8a" />
            <circle cx={112} cy={190} r={4} fill="#21d4fd" />
            <rect x={88} y={198} width={24} height={4} fill="#7a3cff" />
            <rect x={68} y={164} width={18} height={12} fill="#1d4dff" {...st} strokeWidth={1.5} />
            <ellipse cx={100} cy={152} rx={30} ry={8} fill="#c9d1e6" {...st} />
          </g>
        ),
        over: (
          <g>
            <circle cx={100} cy={92} r={76} fill="#bdf3ff" fillOpacity={0.18} stroke="#fff" strokeWidth={5} />
            <circle cx={100} cy={92} r={76} fill="none" stroke={INK} strokeWidth={2} />
            <path d="M48 52 Q62 30 90 22" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.9} />
          </g>
        ),
      };
    case "mecha":
      return {
        torso: "#f7f7ff",
        sleeve: "#2b2233",
        details: (
          <g>
            <path d="M66 170 L90 160 L90 246 L66 246 Z" fill="#ff2e93" />
            <path d="M134 170 L110 160 L110 246 L134 246 Z" fill="#21d4fd" />
            <circle cx={100} cy={188} r={12} fill="#3cff8a" stroke={INK} strokeWidth={3} />
            <circle cx={100} cy={188} r={18} fill="none" stroke="#3cff8a" strokeWidth={2} opacity={0.6}>
              <animate attributeName="r" values="12;22;12" dur="1s" repeatCount="indefinite" />
            </circle>
          </g>
        ),
        hat: (
          <g>
            <rect x={36} y={84} width={16} height={30} rx={5} fill="#ff2e93" {...st} />
            <rect x={148} y={84} width={16} height={30} rx={5} fill="#21d4fd" {...st} />
          </g>
        ),
        over: (
          <g>
            <path d="M44 88 L40 40 L50 36 L54 84 Z" fill="#ffe600" {...st} strokeWidth={2} />
            <path d="M156 88 L160 40 L150 36 L146 84 Z" fill="#ffe600" {...st} strokeWidth={2} />
          </g>
        ),
      };
    case "flowerking":
      return {
        torso: `url(#rainbow-${uid})`,
        sleeve: "#7a3cff",
        details: (
          <g>
            <path d="M70 150 L100 246 L130 150" fill="#ffe600" opacity={0.9} {...st} />
            <MiniFlower x={100} y={196} r={10} />
          </g>
        ),
        over: (
          <g>
            {[-60, -30, 0, 30, 60].map((a) => {
              const r = (a * Math.PI) / 180;
              return <MiniFlower key={a} x={100 + Math.sin(r) * 54} y={86 - Math.cos(r) * 62} r={a === 0 ? 14 : 10} />;
            })}
          </g>
        ),
      };
    default:
      return {
        torso: "#ff5ec4",
        sleeve: "#ff5ec4",
        details: (
          <g>
            <ellipse cx={100} cy={154} rx={36} ry={10} fill="#d63a9e" {...st} />
            <line x1={90} y1={160} x2={88} y2={190} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
            <line x1={110} y1={160} x2={112} y2={190} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
            <path d="M76 214 L124 214 L120 238 L80 238 Z" fill="#d63a9e" {...st} strokeWidth={2} />
            <MiniFlower x={100} y={196} r={7} />
          </g>
        ),
      };
  }
}

function Accessory({ id }: { id: string }) {
  switch (id) {
    case "shutter":
      return (
        <g>
          {[64, 104].map((x) => (
            <g key={x}>
              <rect x={x} y={92} width={32} height={26} rx={7} fill="none" stroke="#ff2e93" strokeWidth={4} />
              {[98, 104, 110].map((y) => (
                <line key={y} x1={x + 2} y1={y} x2={x + 30} y2={y} stroke="#ff2e93" strokeWidth={3} />
              ))}
            </g>
          ))}
          <line x1={96} y1={100} x2={104} y2={100} stroke="#ff2e93" strokeWidth={4} />
        </g>
      );
    case "heart":
      return (
        <g stroke={INK} strokeWidth={2.5}>
          {[80, 120].map((x) => (
            <path key={x} d={`M${x} 118 L${x - 16} 102 C${x - 22} 94 ${x - 10} 86 ${x} 96 C${x + 10} 86 ${x + 22} 94 ${x + 16} 102 Z`} fill="#ff2e93" fillOpacity={0.85} />
          ))}
          <line x1={96} y1={100} x2={104} y2={100} />
        </g>
      );
    case "chain":
      return (
        <g>
          <path d="M70 156 Q100 206 130 156" stroke="#ffd23f" strokeWidth={7} strokeDasharray="7 3" fill="none" />
          <circle cx={100} cy={186} r={12} fill="#ffd23f" stroke={INK} strokeWidth={2.5} />
          <text x={100} y={191} fontSize={13} textAnchor="middle" fontWeight={900} fill={INK}>$</text>
        </g>
      );
    case "halo":
      return (
        <g>
          <ellipse cx={100} cy={22} rx={44} ry={10} fill="none" stroke="#ffe600" strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            return <MiniFlower key={i} x={100 + Math.cos(a) * 44} y={22 + Math.sin(a) * 10} r={5} />;
          })}
        </g>
      );
    default:
      return null;
  }
}

export function Avatar({ look, size = 220, className = "" }: { look: AvatarLook; size?: number; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const { species, furry } = look;
  const fur = species === "panda" && furry ? "#f7f3ea" : look.furColor;
  const skin = furry ? fur : SKIN;
  const earColor = furry ? fur : look.hairColor;
  const art = outfitArt(look.outfit, uid);
  const st = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
  const whiskers = furry && species !== "bunny" && species !== "panda";

  return (
    <svg viewBox="0 -40 210 290" width={size} height={(size * 290) / 210} className={className} role="img" aria-label="Your museum avatar">
      <defs>
        <linearGradient id={`steel-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#b8c2d6" />
          <stop offset="0.55" stopColor="#e9eef8" />
          <stop offset="1" stopColor="#7b8498" />
        </linearGradient>
        <linearGradient id={`rainbow-${uid}`} x1="0" y1="0" x2="1" y2="0">
          {["#ff2e93", "#ff8a00", "#ffe600", "#3cff8a", "#21d4fd", "#7a3cff"].map((c, i) => (
            <stop key={c} offset={i / 5} stopColor={c} />
          ))}
        </linearGradient>
        <pattern id={`nemes-${uid}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#ffd23f" />
          <rect y="6" width="12" height="6" fill="#1d4dff" />
        </pattern>
      </defs>

      <Tail species={species} color={fur} />

      {/* back hair */}
      {!furry && <path d="M42 110 Q36 40 100 38 Q164 40 158 110 L166 170 Q140 150 134 120 L66 120 Q60 150 34 170 Z" fill={look.hairColor} {...st} />}

      {/* arms */}
      <path d="M70 170 Q46 196 52 232" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M70 170 Q46 196 52 232" stroke={art.sleeve} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M130 170 Q154 196 148 232" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M130 170 Q154 196 148 232" stroke={art.sleeve} strokeWidth={16} fill="none" strokeLinecap="round" />
      <circle cx={52} cy={236} r={9} fill={skin} {...st} />
      <circle cx={148} cy={236} r={9} fill={skin} {...st} />

      {/* torso */}
      <rect x={90} y={136} width={20} height={20} fill={skin} {...st} />
      <path d="M62 250 L66 176 Q70 150 100 148 Q130 150 134 176 L138 250 Z" fill={art.torso} {...st} />
      {art.details}
      {look.acc === "chain" && <Accessory id="chain" />}

      {/* head */}
      <circle cx={100} cy={100} r={52} fill={skin} {...st} />
      {furry && species === "panda" && (
        <>
          <ellipse cx={80} cy={106} rx={15} ry={18} fill="#16131c" transform="rotate(20 80 106)" />
          <ellipse cx={120} cy={106} rx={15} ry={18} fill="#16131c" transform="rotate(-20 120 106)" />
        </>
      )}
      {furry && <ellipse cx={100} cy={126} rx={22} ry={14} fill="#fff7f0" stroke={INK} strokeWidth={2} />}

      {/* eyes */}
      {[80, 120].map((x) => {
        const d = x < 100 ? -1 : 1;
        return (
          <g key={x}>
            <ellipse cx={x} cy={105} rx={11} ry={14} fill={look.eyeColor} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={x} cy={108} rx={6} ry={8} fill={INK} opacity={0.55} />
            <circle cx={x - 4} cy={99} r={4} fill="#fff" />
            <circle cx={x + 4} cy={111} r={2} fill="#fff" />
            <path d={`M${x - 13} 95 Q${x} 86 ${x + 13} 95 L${x + 13 * d + 5 * d} 91`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}

      <ellipse cx={66} cy={124} rx={9} ry={4.5} fill="#ff6fa8" opacity={0.65} />
      <ellipse cx={134} cy={124} rx={9} ry={4.5} fill="#ff6fa8" opacity={0.65} />

      {furry && <path d="M95 117 L105 117 L100 123 Z" fill="#ff4f8b" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />}
      <path d="M92 127 Q96 132 100 127 Q104 132 108 127" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {species === "cat" && <path d="M103 129 L105 134 L107 129 Z" fill="#fff" stroke={INK} strokeWidth={1} />}
      {whiskers && (
        <g stroke={INK} strokeWidth={1.8} strokeLinecap="round">
          <line x1={76} y1={120} x2={52} y2={115} />
          <line x1={76} y1={126} x2={52} y2={128} />
          <line x1={124} y1={120} x2={148} y2={115} />
          <line x1={124} y1={126} x2={148} y2={128} />
        </g>
      )}

      {/* bangs / tuft */}
      {furry ? (
        <path d="M84 52 Q92 36 100 46 Q108 34 116 52 Q100 46 84 52 Z" fill={look.hairColor} stroke={INK} strokeWidth={2} />
      ) : (
        <path d="M48 98 Q50 46 100 44 Q150 46 152 98 L142 80 L130 94 L120 72 L106 92 L94 70 L80 92 L70 74 L58 96 Z" fill={look.hairColor} {...st} />
      )}

      {art.hat}
      <Ears species={species} color={species === "panda" ? "#16131c" : earColor} />
      {look.acc !== "chain" && <Accessory id={look.acc} />}
      {art.over}
    </svg>
  );
}
