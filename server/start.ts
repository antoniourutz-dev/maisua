import { createServer } from 'node:http';
import sirv from 'sirv';

const files = sirv('dist', { single: true, etag: true });
const server = createServer((req, res) => {
  res.setHeader('Permissions-Policy', 'microphone=(self)');
  files(req, res);
});
server.requestTimeout = 20000;
server.listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '127.0.0.1');
