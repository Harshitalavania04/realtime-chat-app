import 'dotenv/config';
import  http from 'http';
import fs from 'fs/promises';     
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logDir = path.join(__dirname, 'logs');
const logFile = path.join(logDir, 'requests.log');

await fs.mkdir(logDir, { recursive: true });

const PORT=process.env.PORT || 3000;
const server = http.createServer(async(req,res) => {
    const line = `${new Date().toISOString()} ${req.method} ${req.url}\n`;
    try{
        await fs.appendFile(logFile, line);
    } catch (error) {
        console.error('Error writing to log file:', error);
    }
    if(req.url === '/'){
        res.writeHead(200,{ 'content-type': 'text/plain' });
        res.end('Hello');
    }
    else if(req.url === '/health'){
        res.writeHead(200,{ 'content-type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok' }));
    }
    else{
        res.writeHead(404,{ 'content-type': 'text/plain' });
        res.end('Not Found');
    }
});
server.listen(PORT,() => {
    console.log(`server chal rha hai iss ${PORT} par`);
});