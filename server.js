const express = require('express');
const http = require('http');
const { PeerServer } = require('peer');

const app = express();
const server = http.createServer(app);

// PeerJS signaling server shares the same host and port as the game.
PeerServer({ server, path: '/peerjs', proxied: true });

app.use(express.static(__dirname));
app.get('/health', (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => {
  console.log(`Dark Forest is listening on ${port}`);
});
