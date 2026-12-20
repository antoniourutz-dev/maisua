import { durableAdmission } from './budget.ts';
import { speechHandler } from './speech.ts';

declare const Deno: {
  env: { get(name: string): string | undefined };
  serve(handler: (req: Request) => Promise<Response>): unknown;
};

const keys: Record<string, string> = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') ?? '{}');
const local = Deno.env.get('SUPABASE_PUBLISHABLE_KEY');
if (local) keys.local = local;
Deno.serve(
  speechHandler(Object.values(keys), Deno.env.get('AZURE_SPEECH_KEY'), fetch, {
    admit: durableAdmission({
      enabled: Deno.env.get('MAISUA_ORAL_REMOTE_APPROVED') === 'true',
      url: Deno.env.get('SUPABASE_URL'), key: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
      calls: Deno.env.get('MAISUA_ORAL_DAILY_CALLS'), microEuro: Deno.env.get('MAISUA_ORAL_DAILY_MICRO_EURO'),
      sttPerSecond: Deno.env.get('MAISUA_ORAL_STT_MICRO_EURO_SECOND'),
      ttsPerChar: Deno.env.get('MAISUA_ORAL_TTS_MICRO_EURO_CHAR'),
      parallel: Deno.env.get('MAISUA_ORAL_MAX_PARALLEL'),
    }),
    allowedOrigins: Deno.env.get('ALLOWED_ORIGINS'),
    region: Deno.env.get('AZURE_SPEECH_REGION'),
  }),
);
