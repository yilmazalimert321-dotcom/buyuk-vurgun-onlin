const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors({ origin: true }));
app.get('/', (_req, res) => res.status(200).send('Buyuk Vurgun multiplayer server is running.'));
app.get('/health', (_req, res) => res.json({ ok: true, game: 'Buyuk Vurgun', maxPlayers: 20 }));
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
  transports: ['websocket', 'polling'],
  pingInterval: 25000,
  pingTimeout: 20000,
});
const MAX_PLAYERS = 20;
const ROOM = 'buyuk-vurgun';
const players = new Map();
function snapshot() { return [...players.values()]; }
function broadcast() { io.to(ROOM).emit('players:update', snapshot()); }
io.on('connection', (socket) => {
  socket.on('room:join', (data = {}) => {
    if (socket.data.joined) return;
    const room = data.room === ROOM ? ROOM : ROOM;
    if (players.size >= MAX_PLAYERS) { socket.emit('room:full'); return; }
    socket.join(room);
    socket.data.joined = true;
    const name = 'Oyuncu';
    players.set(socket.id, { id: socket.id, name, p: [0, 0, 0, 0], v: 0 });
    socket.emit('room:joined', { count: players.size, max: MAX_PLAYERS });
    broadcast();
  });
  socket.on('player:update', (data = {}) => {
    if (!socket.data.joined) return;
    if (!Array.isArray(data.p) || data.p.length !== 4 || !data.p.every(Number.isFinite)) return;
    if (data.p.slice(0, 3).some(v => Math.abs(v) > 3000) || Math.abs(data.p[3]) > 1000) return;
    const prev = players.get(socket.id); if (!prev) return;
    const name = typeof data.name === 'string' ? data.name.replace(/[<>]/g, '').slice(0, 18) : 'Oyuncu';
    players.set(socket.id, { id: socket.id, name: name || 'Oyuncu', p: data.p.map(Number), v: data.v === 1 ? 1 : 0 });
    broadcast();
  });
  socket.on('disconnect', () => { if (players.delete(socket.id)) broadcast(); });
});
const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => console.log(`Buyuk Vurgun server listening on ${port}`));
