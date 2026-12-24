import 'dotenv/config';
import http from 'http';
import app from './app.js';
import { initSocket } from './sockets/index.js';
import { pool } from './config/db.js';

const PORT=process.env.PORT || 3000;

const server = http.createServer(app);
const io = initSocket(server);

server.listen(PORT,() => {
    console.log(`Server running on http://localhost:${PORT}`);
}); 

function shutDown(){
    console.log('Band kar rahe hain...');
    io.close(async()=>{
        await pool.end();
        process.exit(0);
    })
}
process.once('SIGTERM',shutDown);
process.once('SIGINT',shutDown);