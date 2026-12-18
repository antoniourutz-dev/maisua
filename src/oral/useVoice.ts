import { useEffect, useRef, useState } from 'react';
import { capture, type Attempt } from './record';
import type { Locale } from './course';
import type { Result } from './assessment';
import { assess, configured } from './supabase';
import { copy, type Language } from './i18n';
type Issue = Exclude<keyof typeof copy.es, 'progress'>;
type Mode = 'ready' | 'permission' | 'recording' | 'closing' | 'decoding' | 'assessing';

export function useVoice(topicId: string, language: Language, locale?: Locale) {
  const t = copy[language];
  const [playing, setPlaying] = useState('');
  const [warning, warn] = useState<{ id: string; message: Issue }>();
  const [mode, setMode] = useState<Mode>('ready');
  const [level, setLevel] = useState({ seconds: 0, volume: 0 });
  const [attempt, setAttempt] = useState<Attempt>();
  const [result, setResult] = useState<Result>();
  const [previous, setPrevious] = useState<number>();
  const [heard, setHeard] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [slow, setSlow] = useState(false);
  const stopPlayback = useRef<() => void>(() => {});
  const recorder = useRef<ReturnType<typeof capture> | null>(null);
  const pending = useRef<AbortController | null>(null);
  const busy = mode !== 'ready';
  function stop() {
    stopPlayback.current();
    stopPlayback.current = () => {};
    setPlaying('');
  }
  function cancel() {
    stop();
    recorder.current?.cancel();
    recorder.current = null;
    pending.current?.abort();
    pending.current = null;
    setMode('ready');
  }
  function eraseRecording() {
    if (playing === 'self') stop();
    setAttempt(undefined);
    if (warning?.id === 'self') warn(undefined);
  }
  function discard() {
    cancel();
    setAttempt(undefined);
    setResult(undefined);
    warn(undefined);
  }
  function reset() {
    discard();
    setHeard(false);
    setUnavailable(false);
    setPrevious(undefined);
  }
  useEffect(() => {
    if (!locale) return;
    reset();
    window.speechSynthesis?.getVoices();
    const hide = () => {
      if (document.hidden) cancel();
    };
    const leave = () => reset();
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', leave);
    return () => {
      stopPlayback.current();
      recorder.current?.cancel();
      pending.current?.abort();
      pending.current = null;
      recorder.current = null;
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('pagehide', leave);
    };
  }, [topicId, locale]);
  function play(id: string, text: string, full = false, blob?: Blob) {
    if (busy || !locale) return;
    stop();
    warn(undefined);
    if (playing === id) return;
    let active = true;
    let clean: () => void = () => {};
    const done = (error?: Issue) => {
      if (!active) return;
      active = false;
      clean();
      stopPlayback.current = () => {};
      setPlaying('');
      if (full) setUnavailable(error === 'noVoice');
      if (error) warn({ id, message: error });
      else if (full) setHeard(true);
    };
    stopPlayback.current = () => {
      active = false;
      clean();
    };
    setPlaying(id);
    const local = () => {
      const synth = window.speechSynthesis;
      const voiceError = 'noVoice';
      if (!synth || !window.SpeechSynthesisUtterance) return done(voiceError);
      const voices = synth.getVoices();
      const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(locale!.slice(0, 2)));
      const voice =
        candidates.find((v) => v.lang === locale && v.localService) ??
        candidates.find((v) => v.lang === locale) ??
        candidates.find((v) => v.localService) ??
        candidates[0];
      if (voices.length && !voice) return done(voiceError);
      const parts = text.match(/.{1,150}(?:\s+|$)|\S+/gu) ?? [text];
      let current: SpeechSynthesisUtterance | undefined;
      let timer = 0;
      const speak = () => {
        if (!active) return;
        const s = parts.shift();
        if (!s) return done();
        current = new SpeechSynthesisUtterance(s);
        current.lang = voice?.lang ?? locale!;
        if (voice) current.voice = voice;
        current.rate = slow ? 0.72 : 1;
        timer = window.setTimeout(() => done(voiceError), s.length < 60 ? 16000 : 45000);
        current.onend = () => {
          clearTimeout(timer);
          speak();
        };
        current.onerror = () => done(voiceError);
        try {
          synth.speak(current);
        } catch {
          done(voiceError);
        }
      };
      clean = () => {
        clearTimeout(timer);
        if (current) {
          current.onend = null;
          current.onerror = null;
        }
        synth.cancel();
      };
      speak();
    };
    if (!blob) {
      try {
        local();
      } catch {
        done('noVoice');
      }
      return;
    }
    const src = URL.createObjectURL(blob);
    const player = new Audio(src);
    const failed = () => done('noPlayback');
    const timeout = window.setTimeout(failed, 40000);
    clean = () => {
      clearTimeout(timeout);
      player.onended = null;
      player.onerror = null;
      player.pause();
      player.removeAttribute('src');
      URL.revokeObjectURL(src);
    };
    player.onended = () => done();
    player.onerror = failed;
    void player.play().catch(failed);
  }

  async function evaluate(take: Attempt, text: string) {
    if (!locale || pending.current) return;
    setMode('assessing');
    const controller = new AbortController();
    pending.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await assess(take.wav, text, locale, controller.signal);
      if (pending.current !== controller) return;
      if (typeof response === 'string') warn({ id: 'evaluate', message: response });
      else {
        setAttempt(take);
        setResult(response);
      }
    } finally {
      clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setMode('ready');
      }
    }
  }

  function record(reference?: string) {
    if (busy || recorder.current || pending.current || (reference && !configured)) return;
    if (result) setPrevious(result.scores.pronScore);
    discard();
    setLevel({ seconds: 0, volume: 0 });
    setMode('permission');
    recorder.current = capture({
      onReady: () => setMode('recording'),
      onClosing: () => setMode('closing'),
      onDecoding: () => setMode('decoding'),
      onLevel: (seconds, volume) => setLevel({ seconds, volume }),
      onDone: (a) => {
        recorder.current = null;
        if (reference) void evaluate(a, reference);
        else {
          setAttempt(a);
          setMode('ready');
        }
      },
      onError: (message) => {
        recorder.current = null;
        warn({ id: 'record', message });
        setMode('ready');
      },
    });
  }

  return {
    playing,
    warning: warning && { id: warning.id, message: t[warning.message] },
    play,
    t,
    language,
    locale,
    configured,
    mode,
    level,
    heard,
    canRecord: heard || unavailable || !window.speechSynthesis,
    attempt,
    previous,
    busy,
    record,
    cancel,
    reset,
    eraseRecording,
    finish: () => recorder.current?.finish(),
    result,
    slow,
    setSlow,
  };
}
export type Voice = ReturnType<typeof useVoice>;
