export function encodeWav(samples: Float32Array, rate: number) {
  const count = Math.min(15 * 16000, Math.floor((samples.length * 16000) / rate));
  const out = new ArrayBuffer(44 + count * 2);
  const v = new DataView(out);
  const label = (i: number, s: string) => {
    for (let j = 0; j < s.length; j++) v.setUint8(i + j, s.charCodeAt(j));
  };
  label(0, 'RIFF');
  v.setUint32(4, out.byteLength - 8, true);
  label(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 16000, true);
  v.setUint32(28, 32000, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  label(36, 'data');
  v.setUint32(40, count * 2, true);
  for (let i = 0; i < count; i++) {
    const from = Math.floor((i * rate) / 16000),
      to = Math.max(from + 1, Math.floor(((i + 1) * rate) / 16000));
    let sum = 0;
    for (let j = from; j < to; j++) sum += samples[j];
    v.setInt16(44 + 2 * i, Math.round(Math.max(-1, Math.min(1, sum / (to - from))) * 32767), true);
  }
  return out;
}
export function volume(a: Float32Array) {
  let sum = 0;
  for (const x of a) sum += x * x;
  return Math.sqrt(sum / Math.max(1, a.length));
}
export type Attempt = { wav: Blob; seconds: number; peaks: number[] };
export function capture(options: {
  onReady: () => void;
  onLevel: (seconds: number, peak: number) => void;
  onDone: (attempt: Attempt) => void;
  onError: (message: string) => void;
}) {
  let ctx: AudioContext | undefined,
    stream: MediaStream | undefined,
    node: AudioWorkletNode | undefined,
    timer: number | undefined;
  let closed = false;
  const blocks: Float32Array[] = [];
  const peaks: number[] = [];
  let total = 0;
  const stopTracks = () => stream?.getTracks().forEach((t) => t.stop());
  function release() {
    closed = true;
    window.clearTimeout(timer);
    stopTracks();
    if (node) {
      node.port.onmessage = null;
      node.disconnect();
      node.port.close();
    }
    if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => {});
  }
  function fail(message: string) {
    if (closed) return;
    release();
    options.onError(message);
  }
  function finish() {
    if (!ctx || closed) return;
    release();
    if (total < ctx.sampleRate * 0.5)
      return options.onError('La grabación es muy corta. Di la frase completa antes de parar.');
    if (!peaks.some((v) => v > 0.003))
      return options.onError('Casi no se oye tu voz. Acércate al micrófono y repite la frase.');
    const samples = new Float32Array(total);
    let offset = 0;
    for (const block of blocks) {
      samples.set(block, offset);
      offset += block.length;
    }
    const wav = new Blob([encodeWav(samples, ctx.sampleRate)], { type: 'audio/wav' });
    options.onDone({ wav, peaks, seconds: Math.min(15, total / ctx.sampleRate) });
  }
  async function start() {
    if (
      !window.isSecureContext ||
      !navigator.mediaDevices?.getUserMedia ||
      !window.AudioContext ||
      !window.AudioWorkletNode
    ) {
      fail('Para grabar necesitas HTTPS y un navegador compatible con el micrófono.');
      return;
    }
    try {
      timer = window.setTimeout(
        () => fail('No se pudo iniciar la grabación. Comprueba los permisos y el dispositivo de audio.'),
        30000,
      );
      ctx = new AudioContext();
      const running = ctx.resume();
      const permission = navigator.mediaDevices
        .getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
          video: false,
        })
        .then((s) => {
          stream = s;
          if (closed) stopTracks();
        });
      await Promise.all([permission, running, ctx.audioWorklet.addModule('/maisua-voice.js')]);
      if (closed || !stream) return;
      stream.getAudioTracks()[0].onended = () =>
        fail('Se ha desconectado el micrófono. Vuelve a intentarlo.');
      const input = ctx.createMediaStreamSource(stream);
      node = new AudioWorkletNode(ctx, 'maisua-voice', {
        channelCount: 1,
        channelCountMode: 'explicit',
      });
      node.port.onmessage = ({ data }: MessageEvent<Float32Array>) => {
        if (closed || !ctx) return;
        const value = volume(data);
        peaks.push(value);
        blocks.push(data);
        total += data.length;
        options.onLevel(total / ctx.sampleRate, value);
        if (total >= 15 * ctx.sampleRate) finish();
      };
      input.connect(node);
      node.connect(ctx.destination);
      clearTimeout(timer);
      timer = window.setTimeout(finish, 15000);
      options.onReady();
    } catch (error) {
      fail(
        error instanceof DOMException && error.name === 'NotAllowedError'
          ? 'No hay permiso para usar el micrófono. Puedes activarlo en el navegador o seguir escuchando.'
          : 'No se pudo iniciar el micrófono. Comprueba que está conectado y disponible.',
      );
    }
  }
  void start();
  return { finish, cancel: release };
}
