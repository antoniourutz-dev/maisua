import { useEffect, useRef, useState } from 'react';
import { capture, type Attempt } from './record';
import type { Locale } from './course';
import type { Result } from './assessment';

export function useVoice(topicId: string, locale?: Locale) {
  const [cloud, setCloud] = useState(false);
  const [playing, setPlaying] = useState('');
  const [warning, warn] = useState<{ id: string; message: string }>();
  const [mode, setMode] = useState<'ready' | 'permission' | 'recording' | 'assessing'>('ready');
  const [level, setLevel] = useState({ seconds: 0, volume: 0 });
  const [attempt, setAttempt] = useState<Attempt>();
  const [result, setResult] = useState<Result>();
  const [previous, setPrevious] = useState<Result>();
  const [heard, setHeard] = useState(false);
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
  function discard() {
    cancel();
    setAttempt(undefined);
    setResult(undefined);
    warn(undefined);
  }
  function reset() {
    discard();
    setHeard(false);
    setPrevious(undefined);
  }
  useEffect(() => {
    if (!locale) return;
    let alive = true;
    const controller = new AbortController();
    setCloud(false);
    void fetch('/api/oral/status', { cache: 'no-store', signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive) setCloud(d?.enabled === true);
      })
      .catch(() => {});
    window.speechSynthesis?.getVoices();
    const hide = () => {
      if (document.hidden) cancel();
    };
    const leave = () => cancel();
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('pagehide', leave);
    return () => {
      alive = false;
      controller.abort();
      stopPlayback.current();
      recorder.current?.cancel();
      pending.current?.abort();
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
    const done = (error?: string) => {
      if (!active) return;
      active = false;
      clean();
      setPlaying('');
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
      const unavailable =
        'No se ha podido reproducir el modelo. Comprueba las voces de ' +
        (locale === 'fr-FR' ? 'francés' : 'inglés') +
        ' del dispositivo.';
      if (!synth || !window.SpeechSynthesisUtterance) return done(unavailable);
      const voices = synth.getVoices();
      const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(locale!.slice(0, 2)));
      const voice =
        candidates.find((v) => v.lang === locale && v.localService) ??
        candidates.find((v) => v.lang === locale) ??
        candidates.find((v) => v.localService) ??
        candidates[0];
      if (voices.length && !voice) return done(unavailable);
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
        timer = window.setTimeout(() => done(unavailable), s.length < 60 ? 16000 : 45000);
        current.onend = () => {
          clearTimeout(timer);
          speak();
        };
        current.onerror = () => done(unavailable);
        synth.speak(current);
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
    if (!cloud && !blob) {
      local();
      return;
    }
    const src = blob ? URL.createObjectURL(blob) : '/api/oral/listen/' + id;
    const player = new Audio(src);
    let timeout = window.setTimeout(() => fallback(), 12000);
    player.onplaying = () => {
      clearTimeout(timeout);
      timeout = window.setTimeout(
        () => fallback(),
        Math.max(15000, (player.duration || 60) * 1600 + 5000),
      );
    };
    player.playbackRate = slow && !blob ? 0.72 : 1;
    let switched = false;
    clean = () => {
      clearTimeout(timeout);
      player.onended = null;
      player.onerror = null;
      player.pause();
      player.removeAttribute('src');
      if (blob) URL.revokeObjectURL(src);
    };
    function fallback() {
      if (!active || switched) return;
      switched = true;
      if (blob) done('No se pudo reproducir tu grabación. Vuelve a grabarte.');
      else {
        clean();
        local();
      }
    }
    player.onended = () => done();
    player.onerror = fallback;
    void player.play().catch(fallback);
  }
  function record() {
    if (!heard || busy) return;
    if (result) setPrevious(result);
    discard();
    setLevel({ seconds: 0, volume: 0 });
    setMode('permission');
    recorder.current = capture({
      onReady: () => setMode('recording'),
      onLevel: (seconds, volume) => setLevel({ seconds, volume }),
      onDone: (a) => {
        setAttempt(a);
        setMode('ready');
      },
      onError: (message) => {
        warn({ id: 'record', message });
        setMode('ready');
      },
    });
  }
  async function evaluate(id: string) {
    if (!cloud || !attempt || busy || result) return;
    stop();
    warn(undefined);
    setMode('assessing');
    const controller = new AbortController();
    pending.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 21000);
    try {
      const r = await fetch('/api/oral/assess/' + id, {
        method: 'POST',
        headers: { 'Content-Type': 'audio/wav', 'X-Maisua-Oral': '1' },
        body: await attempt.wav.arrayBuffer(),
        signal: controller.signal,
      });
      if (!r.ok) throw Error(String(r.status));
      const score = await r.json();
      if (pending.current === controller) setResult(score);
    } catch (error) {
      if (pending.current === controller) {
        const status = error instanceof Error ? error.message : '';
        warn({
          id: 'evaluate',
          message:
            status === '422'
              ? 'No hemos podido entender la frase. Busca un sitio tranquilo y prueba otra vez.'
              : status === '429'
                ? 'Se ha alcanzado el límite de evaluaciones. Puedes seguir practicando sin enviar audio.'
                : 'No se pudo evaluar tu voz. Puedes escucharla o intentarlo de nuevo.',
        });
      }
    } finally {
      clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setMode('ready');
      }
    }
  }
  return {
    playing,
    warning,
    play,
    cloud,
    mode,
    level,
    heard,
    attempt,
    previous,
    busy,
    record,
    cancel,
    reset,
    discard,
    finish: () => recorder.current?.finish(),
    result,
    evaluate,
    slow,
    setSlow,
  };
}
export type Voice = ReturnType<typeof useVoice>;
