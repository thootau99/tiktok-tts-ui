// Minimal Node.js app: simple HTTP server
const http = require('http');
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
  res.end('Hello from minimal Node.js app\n');
});
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
