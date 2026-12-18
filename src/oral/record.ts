export function encodeWav(samples: Float32Array, rate: number) {
  const count = Math.min(30 * 16000, Math.floor((samples.length * 16000) / rate));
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
export type CaptureIssue = 'unsupported' | 'permissionDenied' | 'mic' | 'invalid' | 'silence';

export function downmix(
  buffer: Pick<AudioBuffer, 'numberOfChannels' | 'length' | 'getChannelData'>,
) {
  const mono = new Float32Array(buffer.length);
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const channel = buffer.getChannelData(c);
    for (let i = 0; i < mono.length; i++) mono[i] += channel[i] / buffer.numberOfChannels;
  }
  return mono;
}

export function capture(options: {
  onReady: () => void;
  onLevel: (seconds: number, peak: number) => void;
  onClosing: () => void;
  onDecoding: () => void;
  onDone: (attempt: Attempt) => void;
  onError: (issue: CaptureIssue) => void;
}) {
  let ctx: AudioContext | undefined,
    stream: MediaStream | undefined,
    recorder: MediaRecorder | undefined,
    worklet: AudioWorkletNode | undefined;
  const blocks: Float32Array[] = [];
  let closed = false,
    closing = false,
    decoding = false;
  let timer = 0,
    meterTimer = 0,
    started = 0;
  const chunks: Blob[] = [];
  const peaks: number[] = [];
  const stopTracks = () => stream?.getTracks().forEach((t) => t.stop());

  function release() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    clearInterval(meterTimer);
    if (recorder) {
      recorder.ondataavailable = recorder.onstop = recorder.onerror = null;
      if (recorder.state !== 'inactive') recorder.stop();
    }
    if (worklet) {
      worklet.port.onmessage = null;
      worklet.port.close();
      worklet.disconnect();
    }
    blocks.length = 0;
    stopTracks();
    chunks.length = 0;
    if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => {});
  }

  function fail(issue: CaptureIssue) {
    if (closed) return;
    release();
    options.onError(issue);
  }

  function complete(mono: Float32Array, rate: number) {
    if (!mono.length || !mono.some((x) => Math.abs(x) > 0.0001)) return fail('silence');
    const wav = new Blob([encodeWav(mono, rate)], { type: 'audio/wav' });
    release();
    options.onDone({ wav, seconds: (wav.size - 44) / 32000, peaks });
  }

  async function decode() {
    if (closed || !ctx || !recorder) return;
    if (!decoding) return fail('mic');
    try {
      const blob = new Blob(chunks, { type: recorder.mimeType });
      const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
      if (closed) return;
      const mono = downmix(decoded);
      complete(mono, decoded.sampleRate);
    } catch {
      fail('invalid');
    }
  }

  function stopRecording() {
    if (closed || decoding || !ctx) return;
    decoding = true;
    clearInterval(meterTimer);
    clearTimeout(timer);
    timer = window.setTimeout(() => fail('invalid'), 10000);
    options.onDecoding();
    try {
      if (recorder) {
        recorder.stop();
        stopTracks();
      } else {
        const mono = new Float32Array(blocks.reduce((n, block) => n + block.length, 0));
        let offset = 0;
        for (const block of blocks) {
          mono.set(block, offset);
          offset += block.length;
        }
        complete(mono, ctx.sampleRate);
      }
    } catch {
      fail('mic');
    }
  }

  function finish() {
    if (closed || closing || decoding || !started) return;
    closing = true;
    clearTimeout(timer);
    options.onClosing();
    // Keep the last syllable, without crossing the 30 second limit.
    timer = window.setTimeout(
      stopRecording,
      Math.min(1000, Math.max(0, started + 30000 - performance.now())),
    );
  }

  async function start() {
    if (
      !window.isSecureContext ||
      !navigator.mediaDevices?.getUserMedia ||
      !window.AudioContext ||
      (!window.MediaRecorder && !window.AudioWorkletNode)
    )
      return fail('unsupported');
    try {
      timer = window.setTimeout(() => fail('mic'), 20000);
      ctx = new AudioContext();
      const permission = navigator.mediaDevices
        .getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
          video: false,
        })
        .then((s) => {
          stream = s;
          if (closed) stopTracks();
        });
      await Promise.all([permission, ctx.resume()]);
      if (closed || !stream) return;
      stream.getAudioTracks()[0].onended = () => {
        if (!decoding) fail('mic');
      };
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      const input = ctx.createMediaStreamSource(stream);
      input.connect(analyser);
      const samples = new Float32Array(analyser.fftSize);
      if (window.MediaRecorder) {
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => {
          if (!closed && e.data.size) chunks.push(e.data);
        };
        recorder.onstop = decode;
        recorder.onerror = () => fail('mic');
        recorder.start();
      } else {
        // Some WebKit builds only expose raw PCM via AudioWorklet.
        await ctx.audioWorklet.addModule('/maisua-voice.js');
        if (closed) return;
        worklet = new AudioWorkletNode(ctx, 'maisua-voice', {
          channelCount: 1,
          channelCountMode: 'explicit',
        });
        worklet.port.onmessage = ({ data }: MessageEvent<Float32Array>) => {
          if (!closed && !decoding) blocks.push(data);
        };
        input.connect(worklet);
        worklet.connect(ctx.destination);
      }
      started = performance.now();
      clearTimeout(timer);
      timer = window.setTimeout(stopRecording, 30000);
      meterTimer = window.setInterval(() => {
        analyser.getFloatTimeDomainData(samples);
        const rms = volume(samples);
        peaks.push(rms);
        options.onLevel(Math.min(30, (performance.now() - started) / 1000), rms);
      }, 80);
      options.onReady();
    } catch (error) {
      fail(
        error instanceof DOMException && error.name === 'NotAllowedError'
          ? 'permissionDenied'
          : 'mic',
      );
    }
  }
  void start();
  return { finish, cancel: release };
}
