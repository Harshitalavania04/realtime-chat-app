import 'dotenv/config';
import  http from 'http';
import fs from 'fs/promises';     
import path from 'path';
import { fileURLToPath } from 'url';

import express from 'express';
import cors from 'cors';
const app=express();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logDir = path.join(__dirname, 'logs');
const logFile = path.join(logDir, 'requests.log');

await fs.mkdir(logDir, { recursive: true });

const PORT=process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use((req,res,next)=>{
    const start=Date.now();
    res.on('finish',()=>{
        const line = `${req.method},${req.url},${res.statusCode} - ${Date.now()-start}ms`;
        fs.appendFile(logFile, line +'\n').catch((err) =>{
            console.log("Error writing to log file:", err);
        });
    });
    next();
});

app.get('/',(req,res)=>res.send('Hello'));
app.get('/health',(req,res)=>res.json({ status:'ok' }));
app.post('/echo',(req,res)=>res.json(req.body));
app.get('/boom',(req,res)=>{throw new error('server tut gyaa');});

app.use((req,res)=> res.status(404).json({error: 'route not found'}));

app.use((err,req,res,next)=>{
    res.status(500).json({ error: err.message });
});



app.listen(PORT,() => {
    console.log(`server chal rha hai iss ${PORT} par`);
});