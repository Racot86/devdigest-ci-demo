import http from 'node:http';
import { config } from './config.js';
import { refund } from './refund.js';

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  if (url.pathname === '/refund') {
    const out = refund(url.searchParams.get('order'), url.searchParams.get('amount'));
    res.writeHead(200);
    res.end(out);
    return;
  }
  res.writeHead(404);
  res.end();
});

server.listen(config.port);
