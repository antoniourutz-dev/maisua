import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { oralTopics } from '../src/oral/course';
import { challenges } from '../src/oral/challenges';

const catalogue = Object.fromEntries(
  Object.entries(oralTopics).flatMap(([topic, { locale, prompts }]) =>
    [...prompts, ...challenges[topic]].map(({ text }) => {
      const id = createHash('sha256')
        .update(locale + '|' + text)
        .digest('hex')
        .slice(0, 16);
      return [id, { locale, text }];
    }),
  ),
);
writeFileSync(
  'supabase/functions/maisua-voz-piloto/models.json',
  JSON.stringify(catalogue, null, 2) + '\n',
);
