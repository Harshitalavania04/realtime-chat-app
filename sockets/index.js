import { Server } from 'socket.io';
import { verifyToken } from '../config/jwt.js';
import { registerChatHandlers } from './chatHandlers.js';

export function initSocket(httpServer) {
    const io = new Server(httpServer);

    io.use((socket,next) => {
        const token = socket.handshake.auth?.token;

        if(!token){
            return next(new Error('Token chahiye'));
        }

        try{
            const payload = verifyToken(token);
            socket.user = { id : Number(payload.sub) , username : payload.username};
            next();
        }catch(err){
            next(new Error('Token galat ya expire ho gaya'));
        }
    });

    io.on('connection',(socket) =>{
        console.log(`socket connected: ${socket.id} (${socket.user.username})`);

        registerChatHandlers(io, socket);

        socket.on('disconnect',(reason) =>{
            console.log(`socket disconnected: ${socket.id} (${reason})`);
        });
    });

    return io;
}