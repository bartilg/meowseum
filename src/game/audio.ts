"use client";

// Tiny WebAudio synth: hype beat + sfx. Everything is generated, no assets.

type Sfx = "perfect" | "good" | "miss" | "hazard" | "classified" | "buy" | "click" | "tierup" | "boost";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;
let beatTimer: number | undefined;

function ac(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function setMuted(m: boolean) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.5;
}

function tone(freq: number, t: number, dur: number, type: OscillatorType, vol: number, slideTo?: number) {
  const c = ac();
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master!);
  o.start(t);
  o.stop(t + dur + 0.02);
}

let noiseBuf: AudioBuffer | null = null;
function noise(t: number, dur: number, vol: number, hp: number) {
  const c = ac();
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = "highpass";
  f.frequency.value = hp;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master!);
  src.start(t);
  src.stop(t + dur + 0.02);
}

const ARP = [0, 4, 7, 11, 14, 11, 7, 4];
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

export function sfx(kind: Sfx) {
  const c = ac();
  const t = c.currentTime;
  switch (kind) {
    case "perfect":
      tone(1318, t, 0.12, "square", 0.18);
      tone(1976, t + 0.05, 0.14, "square", 0.14);
      break;
    case "good":
      tone(988, t, 0.1, "triangle", 0.22);
      break;
    case "miss":
      tone(220, t, 0.18, "sawtooth", 0.12, 110);
      break;
    case "hazard":
      tone(180, t, 0.3, "square", 0.2, 60);
      noise(t, 0.2, 0.3, 800);
      break;
    case "classified":
      [72, 76, 79, 84, 88, 91].forEach((n, i) => tone(midi(n), t + i * 0.05, 0.25, "square", 0.12));
      noise(t, 0.6, 0.12, 4000);
      break;
    case "buy":
      tone(midi(84), t, 0.08, "square", 0.15);
      tone(midi(91), t + 0.07, 0.18, "square", 0.15);
      break;
    case "click":
      tone(1500, t, 0.04, "triangle", 0.12);
      break;
    case "boost":
      tone(200, t, 0.5, "sawtooth", 0.15, 1600);
      break;
    case "tierup":
      [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => {
        tone(midi(n), t + i * 0.08, 0.4, "square", 0.12);
        tone(midi(n + 12), t + i * 0.08, 0.3, "triangle", 0.08);
      });
      break;
  }
}

/** Start the superflat hype loop; stopBeat() ends it. */
export function startBeat(bpm = 150) {
  stopBeat();
  const c = ac();
  const step = 60 / bpm / 4; // 16ths
  let next = c.currentTime + 0.05;
  let i = 0;
  const root = [45, 45, 41, 43]; // A A F G
  beatTimer = window.setInterval(() => {
    while (next < c.currentTime + 0.15) {
      const s = i % 16;
      const bar = Math.floor(i / 16) % 4;
      if (s % 4 === 0) tone(150, next, 0.18, "sine", 0.9, 40); // kick
      if (s === 4 || s === 12) noise(next, 0.15, 0.35, 1500); // clap
      if (s % 2 === 1) noise(next, 0.04, 0.12, 7000); // hat
      if (s % 2 === 0) tone(midi(root[bar] + (s % 8 === 6 ? 12 : 0)), next, step * 1.6, "sawtooth", 0.1); // bass
      tone(midi(root[bar] + 36 + ARP[s % 8]), next, step * 0.9, "square", 0.035); // arp sparkle
      next += step;
      i++;
    }
  }, 40);
}

export function stopBeat() {
  clearInterval(beatTimer);
  beatTimer = undefined;
}
