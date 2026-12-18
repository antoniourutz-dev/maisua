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
    allowedOrigins: Deno.env.get('ALLOWED_ORIGINS'),
    region: Deno.env.get('AZURE_SPEECH_REGION'),
  }),
);
