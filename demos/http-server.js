// Demo 1: Raw Node.js http server, methods, and status codes
const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.method === 'GET' && req.url === '/ping') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'pong' }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(0, () => {
  const { port } = server.address();
  console.log(`Raw HTTP demo listening on port ${port}`);
  http.get(`http://127.0.0.1:${port}/ping`, (r) => {
    console.log('GET /ping status:', r.statusCode);
    server.close();
  });
});
