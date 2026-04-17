const http = require('http');
const check = (path, method, body) => new Promise((resolve) => {
  const data = body ? JSON.stringify(body) : '';
  const req = http.request({
    hostname: 'localhost',
    port: 5000,
    path,
    method,
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data),
    },
  }, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => resolve({ status: res.statusCode, body }));
  });
  req.on('error', (err) => resolve({ error: err.message }));
  req.write(data);
  req.end();
});

(async () => {
  console.log(await check('/api/contact-info', 'GET'));
  console.log(await check('/api/login', 'POST', { email: 'testuser@example.com', password: 'password123' }));
})();