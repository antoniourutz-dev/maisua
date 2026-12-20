export type Usage = { kind: 'stt' | 'tts'; units: number };
export type Admission =
  | { status: 'ok'; release(): Promise<void> }
  | { status: 'limit' | 'busy' | 'unavailable' };
export type Admit = (usage: Usage) => Promise<Admission>;

export const unavailable: Admit = async () => ({ status: 'unavailable' });

type Config = {
  url?: string; key?: string; enabled: boolean; calls?: string; microEuro?: string;
  sttPerSecond?: string; ttsPerChar?: string; parallel?: string;
};
const positive = (s?: string) => {
  const value = Number(s);
  return /^[1-9][0-9]*$/.test(s ?? '') && Number.isSafeInteger(value) ? value : 0;
};

// One reservation per uncached provider call. No audio, IP, transcript or identity
// goes to the ledger. Uncertain provider outcomes retain their reservation.
export function durableAdmission(c: Config, send = fetch, alert = console.warn): Admit {
  const dailyCalls = positive(c.calls), dailyCost = positive(c.microEuro);
  const stt = positive(c.sttPerSecond), tts = positive(c.ttsPerChar);
  const parallel = positive(c.parallel);
  if (!c.enabled || !c.url?.startsWith('https://') || !c.key ||
      !dailyCalls || !dailyCost || !stt || !tts || !parallel || parallel > 25) return unavailable;
  const rpc = (name: string, args: object) => send(
    c.url!.replace(/\/+$/, '') + '/rest/v1/rpc/' + name,
    { method: 'POST', headers: { apikey: c.key!, Authorization: 'Bearer ' + c.key!, 'Content-Type': 'application/json' },
      body: JSON.stringify(args), redirect: 'error', signal: AbortSignal.timeout(2500) },
  );
  return async ({ kind, units }) => {
    const cost = units * (kind === 'stt' ? stt : tts);
    if (!Number.isSafeInteger(cost) || cost <= 0) return { status: 'unavailable' };
    try {
      const result = await rpc('maisua_voice_reserve', {
        p_cost: cost, p_calls_cap: dailyCalls, p_cost_cap: dailyCost, p_parallel: parallel,
      });
      if (!result.ok) return { status: 'unavailable' };
      const a = await result.json();
      if (a.alert === true) alert('maisua_voice_daily_cap_reached');
      if (a.status === 'limit' || a.status === 'busy') return { status: a.status };
      if (a.status !== 'ok' || typeof a.lease !== 'string') return { status: 'unavailable' };
      return { status: 'ok', release: async () => {
        // A crashed request releases its slot by expiry, not by refunding cost.
        await rpc('maisua_voice_release', { p_lease: a.lease }).catch(() => undefined);
      } };
    } catch { return { status: 'unavailable' }; }
  };
}
