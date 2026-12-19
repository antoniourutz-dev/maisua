import { quotaClient } from './quota.ts';
import { speechHandler } from './speech.ts';

declare const Deno: {
  env: { get(name: string): string | undefined };
  serve(handler: (req: Request) => Promise<Response>): unknown;
};

const keys: Record<string, string> = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') ?? '{}');
const local = Deno.env.get('SUPABASE_PUBLISHABLE_KEY');
if (local) keys.local = local;
const enabled = Deno.env.get('MAISUA_ORAL_AZURE_ENABLED') === 'true';
const reserve = enabled
  ? quotaClient(
      Deno.env.get('SUPABASE_URL'),
      (JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as { default?: string }).default,
    )
  : undefined;
Deno.serve(
  speechHandler(Object.values(keys), enabled ? Deno.env.get('AZURE_SPEECH_KEY') : undefined, fetch, {
    allowedOrigins: Deno.env.get('ALLOWED_ORIGINS'),
    region: Deno.env.get('AZURE_SPEECH_REGION'),
    enabled,
    reserve,
  }),
);
