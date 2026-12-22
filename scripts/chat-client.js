import { io } from 'socket.io-client';
import readline from 'readline';

const token = process.argv[2];
const groupId = Number(process.argv[3]);

if (!token || !groupId) {
  console.log('Use: node scripts/chat-client.js <token> <groupId>');
  process.exit(1);
}

const socket = io('http://127.0.0.1:3000', { auth: { token } });

function joinGroup() {
  socket.emit('group:join', { groupId }, (res) => {
    if (res.ok) {
      console.log(`[joined] ${res.group.name} (id ${res.group.id}). Type karo aur Enter dabao.`);
    } else {
      console.log('[join failed]', res.error);
    }
  });
}

socket.on('connect', () => {
  console.log('[connected]', socket.id);
  joinGroup();
});

socket.on('connect_error', (err) => {
  console.log('[connect error]', err.message);
  if (!socket.active) {
    socket.close();
    process.exit(1);
  }
});

socket.on('disconnect', (reason) => {
  console.log('[disconnected]', reason);
});

socket.on('message:new', (m) => {
  const who = m.sender ? m.sender.username : 'Deleted sender';
  const time = new Date(m.createdAt).toLocaleTimeString('en-IN');
  console.log(`[${time}] ${who}: ${m.content}`);
});

const rl = readline.createInterface({ input: process.stdin });

rl.on('line', (line) => {
  const text = line.trim();
  if (!text) return;

  if (text === '/join') return joinGroup();

  if (text === '/leave') {
    return socket.emit('group:leave', { groupId }, (res) => console.log('[leave]', res));
  }

  const content = text === '/long' ? 'a'.repeat(2001) : text;

  socket.emit('message:send', { groupId, content }, (res) => {
    if (!res.ok) console.log('[error]', res.error);
  });
});