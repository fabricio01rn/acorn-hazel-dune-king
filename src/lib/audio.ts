let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  audio: AudioContext,
  frequency: number,
  start: number,
  duration: number,
  gainValue: number,
) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(gainValue, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playBoot() {
  const audio = context();
  if (!audio) return;
  const t = audio.currentTime;
  tone(audio, 660, t, 0.09, 0.03);
  tone(audio, 990, t + 0.1, 0.09, 0.03);
  tone(audio, 1480, t + 0.2, 0.14, 0.035);
}

export function playPing() {
  const audio = context();
  if (!audio) return;
  const t = audio.currentTime;
  tone(audio, 2400, t, 0.07, 0.04);
  tone(audio, 2400, t + 0.14, 0.07, 0.04);
  tone(audio, 2400, t + 0.28, 0.11, 0.045);
}
