import { z } from 'zod';
import { findGroupById, isMember } from '../models/group.model.js';
import { createMessage } from '../models/message.model.js';
import { sendMessageSchema } from '../validators/message.validator.js';

const groupIdSchema = z.number().int().positive();

const roomName = (groupId) => `group:${groupId}`;

function reply(ack, payload) {
  if (typeof ack === 'function') {
    ack(payload);
  }
}

export function registerChatHandlers(io, socket) {
  socket.on('group:join', async (payload, ack) => {
    try {
      const parsed = groupIdSchema.safeParse(payload?.groupId);
      if (!parsed.success) {
        return reply(ack, { ok: false, error: 'groupId ek sahi number hona chahiye' });
      }
      const groupId = parsed.data;

      const group = await findGroupById(groupId);
      if (!group) {
        return reply(ack, { ok: false, error: 'Group nahi mila' });
      }

      const member = await isMember(groupId, socket.user.id);
      if (!member) {
        return reply(ack, { ok: false, error: 'Tum is group ke member nahi ho' });
      }

      await socket.join(roomName(groupId));
      reply(ack, { ok: true, group: { id: group.id, name: group.name } });
    } catch (err) {
      console.error('group:join error:', err.message);
      reply(ack, { ok: false, error: 'Server error' });
    }
  });

  socket.on('group:leave', async (payload, ack) => {
    try {
      const parsed = groupIdSchema.safeParse(payload?.groupId);
      if (!parsed.success) {
        return reply(ack, { ok: false, error: 'groupId ek sahi number hona chahiye' });
      }

      await socket.leave(roomName(parsed.data));
      reply(ack, { ok: true });
    } catch (err) {
      console.error('group:leave error:', err.message);
      reply(ack, { ok: false, error: 'Server error' });
    }
  });

  socket.on('message:send', async (payload, ack) => {
    try {
      const parsedId = groupIdSchema.safeParse(payload?.groupId);
      if (!parsedId.success) {
        return reply(ack, { ok: false, error: 'groupId ek sahi number hona chahiye' });
      }
      const groupId = parsedId.data;
      const room = roomName(groupId);

      if (!socket.rooms.has(room)) {
        return reply(ack, { ok: false, error: 'Pehle group join karo (member hona zaroori hai)' });
      }

      const parsedBody = sendMessageSchema.safeParse({ content: payload?.content });
      if (!parsedBody.success) {
        return reply(ack, { ok: false, error: parsedBody.error.issues[0].message });
      }

      const message = await createMessage(groupId, socket.user.id, parsedBody.data.content);

      io.to(room).emit('message:new', message);
      reply(ack, { ok: true, message });
    } catch (err) {
      console.error('message:send error:', err.message);
      reply(ack, { ok: false, error: 'Server error' });
    }
  });
}
    
        


