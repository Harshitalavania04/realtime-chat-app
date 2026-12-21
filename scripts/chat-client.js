import { io } from 'socket.io-client';

const token = process.argv[2];
const socket = io('http://127.0.0.1:3000', { auth: { token } });

socket.on('connect', () => {
  console.log('connected, socket id:', socket.id);
});

socket.on('disconnect', (reason) => {
  console.log('disconnected:', reason, '| dobara koshish karega?', socket.active);
});

socket.on('connect_error', (err) => {
  console.log('connect error:', err.message, '| dobara koshish karega?', socket.active);
  if (!socket.active) {
    socket.close();
    process.exit(1);
  }
});

socket.io.on('reconnect_attempt', (n) => console.log('reconnect attempt #', n));
socket.io.on('reconnect', (n) => console.log('reconnected, koshish #', n));