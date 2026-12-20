export type SwitchSound = "linear" | "tactile" | "clicky";

let ctx: AudioContext | null = null;

/** Phát tiếng gõ phím ngắn bằng WebAudio (không cần file âm thanh). */
export function tick(type: SwitchSound = "linear") {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = ctx || new AC();
    const dur = type === "clicky" ? 0.09 : 0.07;
    const n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, type === "clicky" ? 6 : 4);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = { linear: 380, tactile: 800, clicky: 3200 }[type];
    f.Q.value = type === "linear" ? 0.9 : 1.6;
    const g = ctx.createGain();
    g.gain.value = type === "linear" ? 2.6 : 2.2;
    src.connect(f);
    f.connect(g);
    g.connect(ctx.destination);
    src.start();
    if (type !== "clicky") {
      const o = ctx.createOscillator(), og = ctx.createGain(), t = ctx.currentTime;
      o.frequency.setValueAtTime(type === "linear" ? 170 : 240, t);
      o.frequency.exponentialRampToValueAtTime(70, t + 0.08);
      og.gain.setValueAtTime(0.35, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o.connect(og);
      og.connect(ctx.destination);
      o.start();
      o.stop(t + 0.1);
    }
  } catch {
    /* trình duyệt không hỗ trợ âm thanh */
  }
}
