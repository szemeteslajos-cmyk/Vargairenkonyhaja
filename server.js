const express = require('express');
const http = require('http');
const { ExpressPeerServer } = require('peer');

const app = express();
const server = http.createServer(app);

// Render HTTPS reverse proxy mögött futó PeerJS jelzőszerver.
// A kliens teljes útvonala: /peerjs/myapp
const peerServer = ExpressPeerServer(server, {
  path: '/myapp',
  proxied: true,
  debug: true
});
app.use('/peerjs', peerServer);

app.use(express.static(__dirname));
app.get('/health', (_req, res) => res.json({ ok: true, service: 'Dark Forest multiplayer' }));

const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => {
  console.log(`Dark Forest is listening on ${port}`);
});
