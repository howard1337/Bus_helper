const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const host = process.env.BUS_HOST || '127.0.0.1';
const port = Number(process.env.BUS_PORT || 4173);
const indexPath = path.join(__dirname, 'index.html');

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host || 'localhost'}`).pathname;
  if (request.method !== 'GET' || !['/', '/index.html'].includes(pathname)) {
    response.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});
    response.end('Not found');
    return;
  }

  fs.readFile(indexPath, (error, contents) => {
    if (error) {
      response.writeHead(500, {'Content-Type':'text/plain; charset=utf-8'});
      response.end('Unable to load the bus helper.');
      return;
    }
    response.writeHead(200, {
      'Content-Type':'text/html; charset=utf-8',
      'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff'
    });
    response.end(contents);
  });
});

server.listen(port, host, () => {
  console.log(`西湖公車小幫手：http://localhost:${port}`);
  if (host === '0.0.0.0') {
    const addresses = Object.values(os.networkInterfaces()).flat().filter((item) => item && item.family === 'IPv4' && !item.internal).map((item) => item.address);
    for (const address of addresses) console.log(`同一 Wi-Fi 的手機可試：http://${address}:${port}`);
    console.log('只提供這個小工具的唯讀頁面；TDX 金鑰只留在開啟網頁的瀏覽器分頁。');
  }
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}

