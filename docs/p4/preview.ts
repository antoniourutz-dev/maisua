import { pilot, render } from './pilot.ts';

const offset = Number(process.argv[2] ?? 0);
if (!Number.isSafeInteger(offset)) throw new Error('Argumento: desplazamiento entero');
const showKey = process.argv.includes('--key');
for (const [i, item] of pilot.entries()) {
  const rotate = (offset + i) % 4;
  const order = Array.from({ length: 4 }, (_, n) => (n + rotate + 4) % 4);
  const visible = render(item, order);
  console.log('\n' + item.prompt);
  visible.forEach((o, n) => console.log(String.fromCharCode(65 + n) + '. ' + o.label +
    (showKey ? (o.id === item.correct ? ' [zuzena] ' : ' [okerra] ') + o.feedback : '')));
}
