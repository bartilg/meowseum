"use client";

import { useEffect, useRef, useState } from "react";
import { EXHIBITS, HAZARDS, HYPE, TIERS, tierIndex, type Exhibit, type Hazard, type Lane } from "@/game/data";
import { activePerks, type Save } from "@/game/store";
import { sfx, startBeat, stopBeat } from "@/game/audio";
import { Avatar } from "./Avatar";

export interface RunResult {
  score: number;
  maxCombo: number;
  perfect: number;
  good: number;
  miss: number;
  hazardsHit: number;
  total: number;
  coins: number;
  xp: number;
  found: string[];
  seen: string[];
}

type Judge = "perfect" | "good" | "miss" | "hit" | "blocked" | null;
interface Note {
  id: number;
  item: Exhibit | Hazard;
  hazard: boolean;
  lane: Lane;
  hitTime: number;
  travel: number;
  judged: Judge;
  judgedAt: number;
}
interface Popup {
  id: number;
  text: string;
  lane: Lane;
  kind: string;
  t: number;
}
interface Snap {
  now: number;
  notes: Note[];
  popups: Popup[];
  score: number;
  combo: number;
  mult: number;
  shield: number;
  hype: string;
  hypeAt: number;
  found: { name: string; emoji: string; t: number } | null;
  shakeAt: number;
  progress: number;
}

const HIT = 17;
const N = 44;
const LEAD = 2400;

function isExhibit(i: Exhibit | Hazard): i is Exhibit {
  return "classified" in i;
}

export function Dash({ save, onFinish }: { save: Save; onFinish: (r: RunResult) => void }) {
  const [snap, setSnap] = useState<Snap | null>(null);
  const simRef = useRef<{
    t0: number;
    notes: Note[];
    popups: Popup[];
    score: number;
    combo: number;
    maxCombo: number;
    shield: number;
    perfect: number;
    good: number;
    miss: number;
    hazardsHit: number;
    coins: number;
    xp: number;
    found: string[];
    seen: string[];
    hype: string;
    hypeAt: number;
    foundFx: Snap["found"];
    shakeAt: number;
    pid: number;
    perfectWin: number;
    goodWin: number;
    done: boolean;
  } | null>(null);
  const finishRef = useRef(onFinish);
  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  const mult = (combo: number) => Math.min(4, 1 + Math.floor(combo / 10) * 0.5);

  useEffect(() => {
    const tier = tierIndex(save.xp);
    const perks = activePerks(save);
    const classifiedChance = TIERS[tier].classified + (tier > 0 ? perks.classified : 0);
    const normal = EXHIBITS.filter((e) => !e.classified);
    const secret = EXHIBITS.filter((e) => e.classified && e.minTier <= tier);
    const notes: Note[] = [];
    let t = 0;
    for (let i = 0; i < N; i++) {
      const p = i / N;
      t += (780 - 400 * p) * (Math.random() < 0.18 ? 0.5 : 1);
      const r = Math.random();
      let item: Exhibit | Hazard;
      if (r < 0.13 && i > 2) item = HAZARDS[Math.floor(Math.random() * HAZARDS.length)];
      else if (secret.length && r < 0.13 + classifiedChance) item = secret[Math.floor(Math.random() * secret.length)];
      else item = normal[Math.floor(Math.random() * normal.length)];
      notes.push({ id: i, item, hazard: !isExhibit(item), lane: item.lane, hitTime: t, travel: 1900 - 950 * p, judged: null, judgedAt: 0 });
    }
    simRef.current = {
      t0: performance.now() + LEAD,
      notes,
      popups: [],
      score: 0,
      combo: 0,
      maxCombo: 0,
      shield: perks.shield,
      perfect: 0,
      good: 0,
      miss: 0,
      hazardsHit: 0,
      coins: 0,
      xp: 0,
      found: [],
      seen: [],
      hype: "",
      hypeAt: -9999,
      foundFx: null,
      shakeAt: -9999,
      pid: 0,
      perfectWin: 60 + perks.window / 2,
      goodWin: 140 + perks.window,
      done: false,
    };
    startBeat(150);
    let raf = 0;
    const end = notes[notes.length - 1].hitTime + 1400;
    const loop = () => {
      const s = simRef.current!;
      const now = performance.now() - s.t0;
      for (const n of s.notes) {
        if (n.judged || now - n.hitTime <= s.goodWin) continue;
        n.judgedAt = now;
        if (n.hazard) {
          n.judged = "blocked";
          continue;
        }
        n.judged = "miss";
        s.miss++;
        s.combo = 0;
        s.popups.push({ id: s.pid++, text: "MISS", lane: n.lane, kind: "miss", t: now });
      }
      s.popups = s.popups.filter((p) => now - p.t < 650);
      setSnap({
        now,
        notes: s.notes.filter((n) => n.hitTime - now < n.travel + 200 && (!n.judged || now - n.judgedAt < 350)).map((n) => ({ ...n })),
        popups: [...s.popups],
        score: s.score,
        combo: s.combo,
        mult: mult(s.combo),
        shield: s.shield,
        hype: s.hype,
        hypeAt: s.hypeAt,
        found: s.foundFx,
        shakeAt: s.shakeAt,
        progress: Math.max(0, Math.min(1, now / end)),
      });
      if (now > end && !s.done) {
        s.done = true;
        stopBeat();
        finishRef.current({
          score: s.score,
          maxCombo: s.maxCombo,
          perfect: s.perfect,
          good: s.good,
          miss: s.miss,
          hazardsHit: s.hazardsHit,
          total: s.notes.filter((n) => !n.hazard).length,
          coins: s.coins,
          xp: s.xp,
          found: s.found,
          seen: s.seen,
        });
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopBeat();
    };
    // run once per mount; save is a snapshot at start of the visit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const press = (lane: Lane) => {
      const s = simRef.current;
      if (!s || s.done) return;
      const now = performance.now() - s.t0;
      let best: Note | null = null;
      for (const n of s.notes) {
        if (n.judged || n.lane !== lane) continue;
        const d = Math.abs(now - n.hitTime);
        if (d <= s.goodWin && (!best || d < Math.abs(now - best.hitTime))) best = n;
      }
      if (!best) return;
      best.judgedAt = now;
      if (best.hazard) {
        if (s.shield > 0) {
          s.shield--;
          best.judged = "blocked";
          s.popups.push({ id: s.pid++, text: "🛡️ BLOCKED", lane, kind: "good", t: now });
          sfx("good");
        } else {
          best.judged = "hit";
          s.hazardsHit++;
          s.combo = 0;
          s.coins = Math.max(0, s.coins - 10);
          s.shakeAt = now;
          s.popups.push({ id: s.pid++, text: `${(best.item as Hazard).name}!! -10🌸`, lane, kind: "miss", t: now });
          sfx("hazard");
        }
        return;
      }
      const ex = best.item as Exhibit;
      const perfect = Math.abs(now - best.hitTime) <= s.perfectWin;
      best.judged = perfect ? "perfect" : "good";
      if (perfect) s.perfect++;
      else s.good++;
      s.combo++;
      s.maxCombo = Math.max(s.maxCombo, s.combo);
      const m = mult(s.combo);
      const q = perfect ? 1.5 : 1;
      s.score += Math.round((perfect ? 100 : 50) * m * (ex.classified ? 5 : 1));
      s.coins += ex.coins * q * m;
      s.xp += ex.xp * q;
      s.popups.push({ id: s.pid++, text: perfect ? "PERFECT!!" : "GOOD!", lane, kind: perfect ? "perfect" : "good", t: now });
      s.seen.push(ex.id);
      if (ex.classified) {
        s.found.push(ex.id);
        s.foundFx = { name: ex.name, emoji: ex.emoji, t: now };
        s.shakeAt = now;
        sfx("classified");
      } else sfx(perfect ? "perfect" : "good");
      if (s.combo % 10 === 0) {
        s.hype = HYPE[Math.floor(Math.random() * HYPE.length)];
        s.hypeAt = now;
        sfx("boost");
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const k = e.key.toLowerCase();
      if (["arrowup", "w", "d", "f"].includes(k)) press("wall");
      else if (["arrowdown", "s", "j", "k", " "].includes(k)) {
        e.preventDefault();
        press("floor");
      }
    };
    window.addEventListener("keydown", key);
    const btns = document.querySelectorAll<HTMLElement>("[data-lane]");
    const handlers: [HTMLElement, (e: PointerEvent) => void][] = [];
    btns.forEach((b) => {
      const h = (e: PointerEvent) => {
        e.preventDefault();
        press(b.dataset.lane as Lane);
      };
      b.addEventListener("pointerdown", h);
      handlers.push([b, h]);
    });
    return () => {
      window.removeEventListener("keydown", key);
      handlers.forEach(([b, h]) => b.removeEventListener("pointerdown", h));
    };
  }, []);

  const now = snap?.now ?? -LEAD;
  const countdown = now < 0 ? Math.ceil(-now / 700) : 0;
  const speedy = snap ? 0.9 - snap.progress * 0.65 : 0.9;
  const incoming = snap?.notes.some((n) => !n.hazard && (n.item as Exhibit).classified && !n.judged);
  const shaking = snap && now - snap.shakeAt < 300;

  return (
    <div className={`dash-root ${shaking ? "shake" : ""} ${incoming ? "classified-mode" : ""}`} style={{ ["--spd" as string]: `${speedy}s` }}>
      <div className="dash-sky" />
      <div className="speedlines" />
      <div className="dash-wall" />
      <div className="dash-floor" />

      {/* HUD */}
      <div className="absolute top-3 left-3 right-3 z-30 flex items-start justify-between gap-2 pointer-events-none">
        <div className="hud-box">
          <div className="text-[10px] tracking-widest">SCORE</div>
          <div className="font-display text-2xl tabular-nums">{snap?.score ?? 0}</div>
        </div>
        <div className="flex-1 max-w-md mt-2">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(snap?.progress ?? 0) * 100}%` }} />
          </div>
          <div className="text-center text-[10px] font-bold mt-1 tracking-widest text-white drop-shadow">GALLERY DASH · 博物館ラン</div>
        </div>
        <div className="hud-box text-right">
          <div className="text-[10px] tracking-widest">COMBO ×{snap?.mult ?? 1}</div>
          <div className="font-display text-2xl tabular-nums">{snap?.combo ?? 0}</div>
          {(snap?.shield ?? 0) > 0 && <div className="text-xs">🛡️×{snap?.shield}</div>}
        </div>
      </div>

      {incoming && <div className="classified-banner">⚠ CLASSIFIED EXHIBIT INCOMING ⚠ 極秘 ⚠ CLASSIFIED ⚠</div>}

      {/* lanes */}
      <div className="lane lane-wall" />
      <div className="lane lane-floor" />
      <div className="hit-ring hit-wall" style={{ left: `${HIT}%` }} />
      <div className="hit-ring hit-floor" style={{ left: `${HIT}%` }} />

      <div className="dash-avatar" style={{ left: `${HIT - 14}%` }}>
        <Avatar look={save} size={150} />
      </div>

      {snap?.notes.map((n) => {
        const x = HIT + ((n.hitTime - now) / n.travel) * (100 - HIT + 8);
        const classified = !n.hazard && (n.item as Exhibit).classified;
        return (
          <div
            key={n.id}
            className={`note note-${n.lane} ${n.hazard ? "note-hazard" : ""} ${classified ? "note-classified" : ""} ${n.judged ? `j-${n.judged}` : ""}`}
            style={{ left: `${x}%` }}
          >
            <span className="note-emoji">{n.item.emoji}</span>
            {n.hazard && <span className="note-tag">{n.item.name}</span>}
            {classified && <span className="note-tag">極秘</span>}
          </div>
        );
      })}

      {snap?.popups.map((p) => (
        <div key={p.id} className={`popup popup-${p.kind} popup-${p.lane}`} style={{ left: `${HIT}%` }}>
          {p.text}
        </div>
      ))}

      {snap && now - snap.hypeAt < 900 && (
        <div key={snap.hypeAt} className="hype-text">
          {snap.hype}
        </div>
      )}

      {snap?.found && now - snap.found.t < 1400 && (
        <div key={snap.found.t} className="found-fx">
          <div className="text-7xl">{snap.found.emoji}</div>
          <div className="font-display text-xl">DISCOVERED!!</div>
          <div className="font-bold">{snap.found.name}</div>
        </div>
      )}

      {countdown > 0 && (
        <div key={countdown} className="countdown">
          {countdown}
        </div>
      )}
      {now >= 0 && now < 500 && <div className="countdown">GO!!</div>}

      {/* touch controls */}
      <div className="absolute bottom-3 inset-x-3 z-30 flex gap-3">
        <button data-lane="wall" className="lane-btn bg-[#21d4fd]">
          ▲ WALL <span className="opacity-70 text-xs">(↑ / F)</span>
        </button>
        <button data-lane="floor" className="lane-btn bg-[#ffe600]">
          ▼ FLOOR <span className="opacity-70 text-xs">(↓ / J / Space)</span>
        </button>
      </div>
    </div>
  );
}
