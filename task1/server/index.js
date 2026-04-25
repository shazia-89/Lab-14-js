const http = require('http');

const fetchUserData = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        id: 101,
        username: 'AlmauStudent2026',
        theme: 'dark'
      });
    }, 500);
  });
};

const server = http.createServer(async (req, res) => {

  if (req.url === '/') {

    const userData = await fetchUserData();

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>SSR Lab</title>

  <script>
    window.__INITIAL_STATE__ = ${JSON.stringify(userData)};
  </script>

  <style>
    body { font-family: Arial; padding: 20px; }
    .loading { opacity: 0.5; }
  </style>
</head>

<body>
  <h1>Dashboard</h1>

  <div id="user-profile" class="loading">
    <h2>Welcome, <span id="display-name">${userData.username}</span></h2>
    <p>Status: <span id="status-badge">Offline</span></p>
    <button id="connect-btn" disabled>Connecting...</button>
  </div>

  <script src="/client.js"></script>
</body>
</html>
`;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);

  } else if (req.url === '/client.js') {

    res.writeHead(200, { 'Content-Type': 'application/javascript' });
    res.end(getClientCode());

  } else {
    res.writeHead(404);
    res.end('Not found');
  }

});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});


function getClientCode() {
  return `
document.addEventListener('DOMContentLoaded', () => {

  console.log('Hydration started');

  const state = window.__INITIAL_STATE__ || {};

  const btn = document.getElementById('connect-btn');
  const status = document.getElementById('status-badge');
  const profile = document.getElementById('user-profile');

  setTimeout(() => {

    profile.classList.remove('loading');
    btn.disabled = false;
    btn.textContent = 'Go Online';

    btn.addEventListener('click', () => {

      if (status.textContent === 'Offline') {
        status.textContent = 'Online';
        status.style.color = 'green';
        btn.textContent = 'Go Offline';
        console.log(state.username + ' is online');
      } else {
        status.textContent = 'Offline';
        status.style.color = 'black';
        btn.textContent = 'Go Online';
      }

    });

    console.log('Hydration finished');

  }, 1000);

});
`;
}