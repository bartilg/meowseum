"use client";

import { useState } from "react";
import {
  ACCESSORIES,
  CARD_SKINS,
  EYE_COLORS,
  EXHIBITS,
  FUR_COLORS,
  HAIR_COLORS,
  OUTFITS,
  SPECIES,
  STICKERS,
  STICKER_PRICE,
  TIERS,
  UPGRADES,
  perkLabel,
  tierIndex,
} from "@/game/data";
import { activePerks, loyalty, resetSave, update, useHydrated, useSave, type Save } from "@/game/store";
import { setMuted, sfx } from "@/game/audio";
import { Avatar } from "./Avatar";
import { Flower } from "./Flower";
import { MemberCard } from "./MemberCard";
import { Dash, type RunResult } from "./Dash";

type Screen = "title" | "create" | "hub" | "dash" | "results" | "wardrobe" | "card" | "codex";

interface Summary extends RunResult {
  coinsEarned: number;
  xpEarned: number;
  tierBefore: number;
  tierAfter: number;
  newFinds: string[];
  grade: string;
}

function Marquee() {
  const t = "★ MEOWSEUM ★ スーパーフラット ★ GO GO GO ★ NOW SHOWING: ??? ★ 極秘 ★ UNDER THE COUNTER ★ かわいい ★ LIVE DINOSAURS (ALLEGEDLY) ★ ";
  return (
    <div className="marquee">
      <div className="marquee-inner">{t.repeat(4)}</div>
    </div>
  );
}

function Bg() {
  return (
    <div className="bg-root" aria-hidden>
      <div className="bg-burst" />
      <div className="bg-flowers" />
      {[
        [6, 14, 90, 0],
        [82, 8, 120, 3],
        [70, 70, 100, 6],
        [4, 74, 140, 9],
        [44, 88, 70, 2],
      ].map(([x, y, s, o]) => (
        <div key={`${x}-${y}`} className="bg-flower" style={{ left: `${x}%`, top: `${y}%` }}>
          <Flower size={s} offset={o} className="spin-slow" />
        </div>
      ))}
    </div>
  );
}

function Btn({ children, onClick, color = "#ffe600", className = "", disabled }: { children: React.ReactNode; onClick: () => void; color?: string; className?: string; disabled?: boolean }) {
  return (
    <button
      className={`pop-btn ${className}`}
      style={{ background: color }}
      disabled={disabled}
      onClick={() => {
        sfx("click");
        onClick();
      }}
    >
      {children}
    </button>
  );
}

function Title({ go }: { go: () => void }) {
  return (
    <div className="screen items-center justify-center text-center gap-6">
      <div className="relative">
        <Flower size={260} className="spin-slow absolute -left-20 -top-24 opacity-90" />
        <h1 className="logo">MEOWSEUM</h1>
        <div className="font-jp text-2xl text-white drop-shadow-[3px_3px_0_#111] -rotate-2">ねこ博物館 ∞ アンダー・ザ・カウンター</div>
      </div>
      <p className="max-w-xl text-lg font-bold bg-white/90 border-4 border-black rounded-2xl px-5 py-3 shadow-[6px_6px_0_#111] rotate-1">
        Slide your membership card <i>under the counter</i>. Visit more, unlock the secret wings: live dinosaurs, Bigfoot, the Holy Grail… Dress up in Napoleon coats & samurai armor. 🐱🦊🐰
      </p>
      <Btn onClick={go} color="#ff2e93" className="text-3xl px-10 py-5 text-white pulse">
        ▶ PRESS START
      </Btn>
    </div>
  );
}

function Swatches({ colors, value, onPick }: { colors: string[]; value: string; onPick: (c: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((c) => (
        <button key={c} aria-label={c} onClick={() => onPick(c)} className={`swatch ${value === c ? "swatch-on" : ""}`} style={{ background: c }} />
      ))}
    </div>
  );
}

function Create({ save, done }: { save: Save; done: () => void }) {
  const [d, setD] = useState({ ...save, name: save.name || "" });
  const set = (p: Partial<Save>) => setD((x) => ({ ...x, ...p }));
  return (
    <div className="screen items-center justify-center">
      <div className="panel max-w-4xl w-full grid md:grid-cols-[280px_1fr] gap-6">
        <div className="flex flex-col items-center">
          <div className="stage">
            <Avatar look={d} size={230} className="bob" />
          </div>
          <div className="font-display text-xl mt-2">{d.name || "NEW MEMBER"}</div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-3xl">MEMBER APPLICATION 申込書</h2>
          <label className="font-bold">
            Name
            <input className="input" maxLength={16} value={d.name} placeholder="Kitty McCurator" onChange={(e) => set({ name: e.target.value })} />
          </label>
          <div>
            <div className="font-bold mb-1">Species</div>
            <div className="flex flex-wrap gap-2">
              {SPECIES.map((s) => (
                <button key={s.id} className={`chip ${d.species === s.id ? "chip-on" : ""}`} onClick={() => set({ species: s.id })}>
                  {s.name} <span className="font-jp text-xs">{s.jp}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button className={`chip ${!d.furry ? "chip-on" : ""}`} onClick={() => set({ furry: false })}>
              Ears only (kemonomimi)
            </button>
            <button className={`chip ${d.furry ? "chip-on" : ""}`} onClick={() => set({ furry: true })}>
              Full fluff (furry)
            </button>
          </div>
          <div>
            <div className="font-bold mb-1">Fur</div>
            <Swatches colors={FUR_COLORS} value={d.furColor} onPick={(c) => set({ furColor: c })} />
          </div>
          <div>
            <div className="font-bold mb-1">Hair</div>
            <Swatches colors={HAIR_COLORS} value={d.hairColor} onPick={(c) => set({ hairColor: c })} />
          </div>
          <div>
            <div className="font-bold mb-1">Eyes</div>
            <Swatches colors={EYE_COLORS} value={d.eyeColor} onPick={(c) => set({ eyeColor: c })} />
          </div>
          <Btn
            color="#ff2e93"
            className="text-white text-xl"
            onClick={() => {
              const memberNo = `${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
              update((s) => ({ ...s, ...d, name: d.name.trim() || "Kitty McCurator", created: true, memberNo: s.created ? s.memberNo : memberNo }));
              sfx("tierup");
              done();
            }}
          >
            SLIDE CARD UNDER THE COUNTER →
          </Btn>
        </div>
      </div>
    </div>
  );
}

function Hub({ save, nav }: { save: Save; nav: (s: Screen) => void }) {
  const ti = tierIndex(save.xp);
  const tier = TIERS[ti];
  const next = TIERS[ti + 1];
  const pct = next ? ((save.xp - tier.xp) / (next.xp - tier.xp)) * 100 : 100;
  const perks = activePerks(save);
  return (
    <div className="screen">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 w-full max-w-6xl mx-auto items-center">
        <div className="flex flex-col items-center">
          <div className="stage stage-big">
            <Flower size={340} className="spin-slow absolute opacity-80" />
            <Avatar look={save} size={280} className="bob relative" />
          </div>
          <div className="name-plate">
            {save.name} <span className="font-jp text-sm">{SPECIES.find((s) => s.id === save.species)?.jp}</span>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card-tilt">
            <MemberCard save={save} />
          </div>
          <div className="panel !p-4">
            <div className="flex justify-between font-bold text-sm">
              <span>
                TIER: {tier.name} <span className="font-jp">{tier.jp}</span>
              </span>
              <span>{next ? `${save.xp}/${next.xp} XP → ${next.name}` : "MAXED ∞"}</span>
            </div>
            <div className="progress-track mt-1">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-3 text-center">
              <Stat label="🌸 COINS" v={save.coins} />
              <Stat label="VISITS" v={save.visits} />
              <Stat label="LOYALTY" v={`×${loyalty(save.visits).toFixed(2)}`} />
              <Stat label="👁️ SECRET" v={`${Math.round((tier.classified + (ti > 0 ? perks.classified : 0)) * 100)}%`} />
            </div>
            {ti === 0 && <div className="text-xs mt-2 font-bold text-[#d6004f]">🔒 Reach BRONZE to start seeing classified exhibits…</div>}
          </div>
          <Btn color="#ff2e93" className="text-white text-2xl py-5 pulse" onClick={() => nav("dash")}>
            🏁 VISIT THE MUSEUM
          </Btn>
          <div className="grid grid-cols-3 gap-3">
            <Btn color="#21d4fd" onClick={() => nav("wardrobe")}>
              ⚔️ ARMORY
            </Btn>
            <Btn color="#3cff8a" onClick={() => nav("card")}>
              💳 CARD STUDIO
            </Btn>
            <Btn color="#b98cff" onClick={() => nav("codex")}>
              📖 CODEX
            </Btn>
          </div>
          <div className="flex gap-2 text-xs">
            <button className="chip" onClick={() => nav("create")}>
              ✏️ Edit look
            </button>
            <button
              className="chip"
              onClick={() => {
                if (confirm("Shred your membership card? All progress lost.")) resetSave();
              }}
            >
              🗑️ Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, v }: { label: string; v: string | number }) {
  return (
    <div className="bg-white border-[3px] border-black rounded-xl py-1">
      <div className="text-[10px] font-bold">{label}</div>
      <div className="font-display text-lg">{v}</div>
    </div>
  );
}

function Results({ r, nav }: { r: Summary; nav: (s: Screen) => void }) {
  return (
    <div className="screen items-center justify-center">
      <div className="panel max-w-2xl w-full text-center pop-in">
        <div className="font-jp">結果発表</div>
        <div className="grade">{r.grade}</div>
        <div className="font-display text-3xl">VISIT COMPLETE!</div>
        <div className="grid grid-cols-3 gap-2 my-4">
          <Stat label="SCORE" v={r.score} />
          <Stat label="MAX COMBO" v={r.maxCombo} />
          <Stat label="PERFECT/GOOD/MISS" v={`${r.perfect}/${r.good}/${r.miss}`} />
          <Stat label="🌸 EARNED" v={`+${r.coinsEarned}`} />
          <Stat label="XP EARNED" v={`+${r.xpEarned}`} />
          <Stat label="SECURITY HITS" v={r.hazardsHit} />
        </div>
        {r.tierAfter > r.tierBefore && (
          <div className="tierup">
            ★ TIER UP!! → {TIERS[r.tierAfter].name} ★<div className="text-sm">New classified exhibits & gear unlocked</div>
          </div>
        )}
        {r.found.length > 0 && (
          <div className="mt-3">
            <div className="font-display">CLASSIFIED SIGHTINGS</div>
            <div className="flex flex-wrap justify-center gap-2 mt-1">
              {[...new Set(r.found)].map((id) => {
                const e = EXHIBITS.find((x) => x.id === id)!;
                return (
                  <span key={id} className="chip chip-on">
                    {e.emoji} {e.name} {r.newFinds.includes(id) && <b className="text-[#ff2e93]">NEW!</b>}
                  </span>
                );
              })}
            </div>
          </div>
        )}
        <div className="flex gap-3 justify-center mt-5">
          <Btn color="#ff2e93" className="text-white" onClick={() => nav("dash")}>
            🏁 AGAIN!!
          </Btn>
          <Btn onClick={() => nav("hub")}>LOBBY</Btn>
        </div>
      </div>
    </div>
  );
}

function ShopItem({
  title,
  sub,
  price,
  minTier,
  owned,
  equipped,
  save,
  onBuy,
  onEquip,
  preview,
}: {
  title: string;
  sub: string;
  price: number;
  minTier: number;
  owned: boolean;
  equipped: boolean;
  save: Save;
  onBuy: () => void;
  onEquip?: () => void;
  preview: React.ReactNode;
}) {
  const locked = tierIndex(save.xp) < minTier;
  return (
    <div className={`shop-item ${equipped ? "shop-on" : ""} ${locked ? "shop-locked" : ""}`}>
      <div className="h-40 flex items-center justify-center overflow-hidden">{preview}</div>
      <div className="font-display text-sm leading-tight">{title}</div>
      <div className="text-[11px] font-bold opacity-80 min-h-8">{sub}</div>
      {locked ? (
        <div className="chip w-full justify-center">🔒 {TIERS[minTier].name}</div>
      ) : owned ? (
        onEquip && (
          <button className={`chip w-full justify-center ${equipped ? "chip-on" : ""}`} onClick={onEquip}>
            {equipped ? "✔ EQUIPPED" : "EQUIP"}
          </button>
        )
      ) : (
        <button
          className="chip w-full justify-center !bg-[#ffe600]"
          disabled={save.coins < price}
          onClick={() => {
            sfx("buy");
            onBuy();
          }}
        >
          BUY {price} 🌸
        </button>
      )}
    </div>
  );
}

function Header({ title, jp, save, back }: { title: string; jp: string; save: Save; back: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <Btn onClick={back}>← LOBBY</Btn>
      <h2 className="logo !text-4xl md:!text-5xl">
        {title} <span className="font-jp text-xl">{jp}</span>
      </h2>
      <div className="chip chip-on text-lg">{save.coins} 🌸</div>
    </div>
  );
}

const buy = (price: number, fn: (s: Save) => Save) => update((s) => (s.coins < price ? s : fn({ ...s, coins: s.coins - price })));

function Wardrobe({ save, nav }: { save: Save; nav: (s: Screen) => void }) {
  return (
    <div className="screen">
      <div className="max-w-6xl mx-auto w-full">
        <Header title="ARMORY" jp="衣装" save={save} back={() => nav("hub")} />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {OUTFITS.map((o) => (
            <ShopItem
              key={o.id}
              title={o.name}
              sub={`${o.blurb} · ${perkLabel(o.perks)}`}
              price={o.price}
              minTier={o.minTier}
              owned={save.ownedOutfits.includes(o.id)}
              equipped={save.outfit === o.id}
              save={save}
              onBuy={() => buy(o.price, (s) => ({ ...s, ownedOutfits: [...s.ownedOutfits, o.id], outfit: o.id }))}
              onEquip={() => update((s) => ({ ...s, outfit: o.id }))}
              preview={<Avatar look={{ ...save, outfit: o.id }} size={120} />}
            />
          ))}
        </div>
        <h3 className="font-display text-2xl text-white drop-shadow-[3px_3px_0_#111] mt-6 mb-2">DRIP ACCESSORIES</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ACCESSORIES.map((a) => (
            <ShopItem
              key={a.id}
              title={a.name}
              sub=""
              price={a.price}
              minTier={a.minTier}
              owned={save.ownedAcc.includes(a.id)}
              equipped={save.acc === a.id}
              save={save}
              onBuy={() => buy(a.price, (s) => ({ ...s, ownedAcc: [...s.ownedAcc, a.id], acc: a.id }))}
              onEquip={() => update((s) => ({ ...s, acc: a.id }))}
              preview={<Avatar look={{ ...save, acc: a.id }} size={120} />}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CardStudio({ save, nav }: { save: Save; nav: (s: Screen) => void }) {
  return (
    <div className="screen">
      <div className="max-w-6xl mx-auto w-full">
        <Header title="CARD STUDIO" jp="カード" save={save} back={() => nav("hub")} />
        <div className="grid lg:grid-cols-[380px_1fr] gap-6">
          <div className="flex flex-col gap-3">
            <div className="card-tilt">
              <MemberCard save={save} />
            </div>
            <label className="panel !p-3 font-bold text-sm">
              Card title (free!)
              <input className="input" maxLength={24} value={save.title} onChange={(e) => update((s) => ({ ...s, title: e.target.value }))} />
            </label>
            <div className="panel !p-3">
              <div className="font-bold text-sm mb-1">Stickers ({STICKER_PRICE}🌸 each, show up to 3)</div>
              <div className="flex flex-wrap gap-2">
                {STICKERS.map((st) => {
                  const owned = save.ownedStickers.includes(st);
                  const on = save.stickers.includes(st);
                  return (
                    <button
                      key={st}
                      className={`chip text-xl ${on ? "chip-on" : ""}`}
                      disabled={!owned && save.coins < STICKER_PRICE}
                      onClick={() => {
                        sfx(owned ? "click" : "buy");
                        if (!owned) buy(STICKER_PRICE, (s) => ({ ...s, ownedStickers: [...s.ownedStickers, st], stickers: [...s.stickers, st].slice(-3) }));
                        else update((s) => ({ ...s, stickers: on ? s.stickers.filter((x) => x !== st) : [...s.stickers, st].slice(-3) }));
                      }}
                    >
                      {st}
                      {!owned && <span className="text-[10px]">{STICKER_PRICE}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-display text-2xl text-white drop-shadow-[3px_3px_0_#111] mb-2">SKINS</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {CARD_SKINS.map((k) => (
                <ShopItem
                  key={k.id}
                  title={k.name}
                  sub=""
                  price={k.price}
                  minTier={k.minTier}
                  owned={save.ownedSkins.includes(k.id)}
                  equipped={save.skin === k.id}
                  save={save}
                  onBuy={() => buy(k.price, (s) => ({ ...s, ownedSkins: [...s.ownedSkins, k.id], skin: k.id }))}
                  onEquip={() => update((s) => ({ ...s, skin: k.id }))}
                  preview={<div className={`mini-card skin-${k.id}`} />}
                />
              ))}
            </div>
            <h3 className="font-display text-2xl text-white drop-shadow-[3px_3px_0_#111] mt-6 mb-2">VIP UPGRADES (stack!)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {UPGRADES.map((u) => (
                <ShopItem
                  key={u.id}
                  title={u.name}
                  sub={u.blurb}
                  price={u.price}
                  minTier={u.minTier}
                  owned={save.upgrades.includes(u.id)}
                  equipped={save.upgrades.includes(u.id)}
                  save={save}
                  onBuy={() => buy(u.price, (s) => ({ ...s, upgrades: [...s.upgrades, u.id] }))}
                  onEquip={() => {}}
                  preview={<div className="text-6xl">{["💳", "🔦", "🌈", "💎", "📜", "🖤"][UPGRADES.indexOf(u)]}</div>}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Codex({ save, nav }: { save: Save; nav: (s: Screen) => void }) {
  const ti = tierIndex(save.xp);
  const seen = EXHIBITS.filter((e) => save.discovered[e.id]).length;
  return (
    <div className="screen">
      <div className="max-w-6xl mx-auto w-full">
        <Header title="CODEX" jp="図鑑" save={save} back={() => nav("hub")} />
        <div className="chip chip-on mb-3">
          {seen}/{EXHIBITS.length} exhibits snapped
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {EXHIBITS.map((e) => {
            const n = save.discovered[e.id] ?? 0;
            const locked = e.minTier > ti;
            return (
              <div key={e.id} className={`codex-item ${e.classified ? "codex-secret" : ""} ${n ? "" : "codex-unseen"}`}>
                <div className="text-5xl">{n ? e.emoji : locked ? "🔒" : "❓"}</div>
                <div className="font-display text-xs leading-tight mt-1">{n ? e.name : e.classified ? "█████ ████" : "???"}</div>
                <div className="text-[10px] font-bold opacity-80">{n ? `${e.blurb} · seen ×${n}` : locked ? `CLASSIFIED · ${TIERS[e.minTier].name}+` : "Keep visiting"}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Game() {
  const save = useSave();
  const hydrated = useHydrated();
  const [screen, setScreen] = useState<Screen>("title");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [runId, setRunId] = useState(0);

  const nav = (s: Screen) => {
    setMuted(save.muted);
    if (s === "dash") setRunId((x) => x + 1);
    setScreen(s);
  };

  const finish = (r: RunResult) => {
    const perks = activePerks(save);
    const loy = loyalty(save.visits);
    const coinsEarned = Math.round(r.coins * (1 + perks.coinMult) * loy);
    const xpEarned = Math.round(r.xp * (1 + perks.xpMult) * loy);
    const tierBefore = tierIndex(save.xp);
    const tierAfter = tierIndex(save.xp + xpEarned);
    const newFinds = [...new Set(r.found)].filter((id) => !save.discovered[id]);
    const acc = r.total ? (r.perfect + r.good * 0.6) / r.total : 0;
    const grade = acc > 0.92 ? "S" : acc > 0.78 ? "A" : acc > 0.6 ? "B" : acc > 0.4 ? "C" : "D";
    update((s) => {
      const discovered = { ...s.discovered };
      for (const id of r.seen) discovered[id] = (discovered[id] ?? 0) + 1;
      return { ...s, coins: s.coins + coinsEarned, xp: s.xp + xpEarned, visits: s.visits + 1, bestScore: Math.max(s.bestScore, r.score), discovered };
    });
    if (tierAfter > tierBefore) sfx("tierup");
    setSummary({ ...r, coinsEarned, xpEarned, tierBefore, tierAfter, newFinds, grade });
    setScreen("results");
  };

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <Bg />
      {screen !== "dash" && <Marquee />}
      <button
        className="mute-btn"
        onClick={() => {
          setMuted(!save.muted);
          update((s) => ({ ...s, muted: !s.muted }));
        }}
      >
        {hydrated && save.muted ? "🔇" : "🔊"}
      </button>
      {screen === "title" && <Title go={() => nav(save.created ? "hub" : "create")} />}
      {screen === "create" && <Create save={save} done={() => nav("hub")} />}
      {screen === "hub" && <Hub save={save} nav={nav} />}
      {screen === "dash" && <Dash key={runId} save={save} onFinish={finish} />}
      {screen === "results" && summary && <Results r={summary} nav={nav} />}
      {screen === "wardrobe" && <Wardrobe save={save} nav={nav} />}
      {screen === "card" && <CardStudio save={save} nav={nav} />}
      {screen === "codex" && <Codex save={save} nav={nav} />}
    </main>
  );
}
