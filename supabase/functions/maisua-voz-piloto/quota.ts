export type Permit = 'ok' | 'rate' | 'daily' | 'monthly' | 'unavailable';
export type Reserve = () => Promise<Permit>;

// The gateway resolves the server-only key in apikey. Never forward the browser's
// publishable key, request headers, audio, transcript, or any learner identifier.
export function quotaClient(
  projectUrl: string | undefined,
  serverKey: string | undefined,
  send: typeof fetch = fetch,
  warn: () => void = () => console.warn('maisua_voice_quota_monthly_80_percent'),
): Reserve {
  return async () => {
    if (!projectUrl || !serverKey) return 'unavailable';
    try {
      const endpoint = new URL('/rest/v1/rpc/maisua_voice_reserve', projectUrl);
      const response = await send(endpoint, {
        method: 'POST',
        headers: { apikey: serverKey, 'Content-Type': 'application/json' },
        body: '{}',
        redirect: 'error',
        signal: AbortSignal.timeout(2500),
      });
      if (!response.ok) return 'unavailable';
      const result = await response.json();
      switch (result) {
        case 'ok_warning':
          warn();
          return 'ok';
        case 'ok':
        case 'rate':
        case 'daily':
        case 'monthly':
          return result;
        default:
          return 'unavailable';
      }
    } catch {
      return 'unavailable';
    }
  };
}
