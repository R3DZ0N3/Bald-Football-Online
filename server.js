const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const app = express();

app.use(express.static('public'));

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

let players = [];
let ball = { x:390, y:190, vx:0, vy:0 };

wss.on('connection', function connection(ws) {
  if (players.length < 2) {
    players.push({ ws, x: players.length === 0 ? 100 : 660, y:180 });
    ws.send(JSON.stringify({ type: 'init', playerIndex: players.length-1 }));
  } else {
    ws.send(JSON.stringify({ type: 'full' }));
    ws.close();
    return;
  }

  ws.on('message', function message(data) {
    const msg = JSON.parse(data);
    if (msg.type === 'move') {
      const pl = players[msg.playerIndex];
      if (pl) {
        pl.x = msg.x;
        pl.y = msg.y;
      }
    }
  });

  ws.on('close', function() {
    players = players.filter(p => p.ws !== ws);
  });
});

function gameLoop() {
  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= 0.99;
  ball.vy *= 0.99;

  players.forEach(pl => {
    const dx = ball.x - pl.x;
    const dy = ball.y - pl.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 30) {
      ball.vx = dx / 5;
      ball.vy = dy / 5;
    }
  });

  if (ball.x < 0 || ball.x > 780) ball.vx *= -1;
  if (ball.y < 0 || ball.y > 380) ball.vy *= -1;

  const state = {
    players: players.map(pl => ({ x: pl.x, y: pl.y })),
    ball
  };
  players.forEach(pl => {
    pl.ws.send(JSON.stringify({ type: 'state', state }));
  });

  setTimeout(gameLoop, 1000/30);
}

gameLoop();

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
