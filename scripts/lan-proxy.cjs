// Share the already-running local Astro dev server on one LAN address.
const http = require('node:http');
const net = require('node:net');

const listenHost = process.argv[2];
if (!listenHost) {
  console.error('Usage: node scripts/lan-proxy.cjs <LAN IP>');
  process.exit(1);
}

const server = http.createServer((request, response) => {
  const upstream = http.request({
    hostname: '::1',
    port: 4321,
    method: request.method,
    path: request.url,
    headers: request.headers,
  }, (upstreamResponse) => {
    response.writeHead(upstreamResponse.statusCode, upstreamResponse.headers);
    upstreamResponse.pipe(response);
  });
  upstream.on('error', () => {
    if (!response.headersSent) response.writeHead(502, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('The local Astro development server is unavailable.');
  });
  request.pipe(upstream);
});

server.on('upgrade', (request, client, head) => {
  const upstream = net.connect(4321, '::1', () => {
    const headers = request.rawHeaders.reduce((lines, value, index, all) => {
      if (index % 2 === 0) lines.push(`${value}: ${all[index + 1]}`);
      return lines;
    }, []);
    upstream.write(`${request.method} ${request.url} HTTP/${request.httpVersion}\r\n${headers.join('\r\n')}\r\n\r\n`);
    if (head.length) upstream.write(head);
    client.pipe(upstream).pipe(client);
  });
  upstream.on('error', () => client.destroy());
  client.on('error', () => upstream.destroy());
});

server.listen(4321, listenHost, () => console.log(`LAN preview: http://${listenHost}:4321/`));
