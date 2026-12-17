let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export type GameSoundType =
  | 'correct'
  | 'wrong'
  | 'victory'
  | 'flip'
  | 'laser'
  | 'explode'
  | 'combo'
  | 'snap'
  | 'shield';

export function playTone(type: GameSoundType, enabled = true): void {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playNote = (
    freq: number,
    start: number,
    duration: number,
    gainPeak = 0.08,
    wave: OscillatorType = 'sine',
    endFreq?: number
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
    }
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (type === 'flip') {
    playNote(460, now, 0.065, 0.05, 'sine', 620);
  } else if (type === 'snap') {
    playNote(580, now, 0.055, 0.06, 'triangle', 740);
  } else if (type === 'laser') {
    playNote(920, now, 0.11, 0.06, 'sawtooth', 260);
  } else if (type === 'explode') {
    playNote(210, now, 0.14, 0.075, 'triangle', 72);
    playNote(660, now + 0.03, 0.12, 0.06, 'sine', 880);
  } else if (type === 'combo') {
    playNote(587.33, now, 0.09, 0.07); // D5
    playNote(739.99, now + 0.06, 0.09, 0.075); // F#5
    playNote(880, now + 0.12, 0.16, 0.085); // A5
  } else if (type === 'shield') {
    playNote(260, now, 0.15, 0.07, 'sawtooth', 120);
  } else if (type === 'correct') {
    playNote(523.25, now, 0.11, 0.075); // C5
    playNote(659.25, now + 0.07, 0.17, 0.08); // E5
  } else if (type === 'wrong') {
    playNote(240, now, 0.15, 0.06, 'triangle');
    playNote(195, now + 0.11, 0.19, 0.06, 'triangle');
  } else {
    playNote(523.25, now, 0.11, 0.08);
    playNote(659.25, now + 0.09, 0.11, 0.08);
    playNote(783.99, now + 0.18, 0.13, 0.085);
    playNote(1046.5, now + 0.29, 0.3, 0.095);
  }
}

export function playGameSound(type: GameSoundType, enabled = true): void {
  playTone(type, enabled);
}
