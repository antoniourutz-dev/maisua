import { readFileSync } from 'node:fs';

// Generate the single index.ts used in the Supabase dashboard without reading any environment.
const read = (file: string) =>
  readFileSync(new URL('../supabase/functions/maisua-voz-piloto/' + file, import.meta.url), 'utf8')
    .replaceAll('\r\n', '\n');
function inline(source: string, dependency: string) {
  if (!source.startsWith(dependency + '\n') || /^import\s/m.test(source.slice(dependency.length)))
    throw new Error('Revisa las dependencias de la función antes de desplegar.');
  return source.slice(dependency.length + 1);
}
const catalogue = JSON.stringify(JSON.parse(read('models.json')), null, 2);
const speech = inline(read('speech.ts'), "import models from './models.json' with { type: 'json' };");
const main = inline(read('index.ts'), "import { speechHandler } from './speech.ts';");
process.stdout.write('const models = ' + catalogue + ';\n' + speech + '\n' + main);
