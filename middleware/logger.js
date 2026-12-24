import fs from 'fs/promises';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logDir = path.join(__dirname,'..','logs');
const logFile =path.join(logDir,'requests.log');

const toFile = process.env.NODE_ENV !== "production"
if (toFile) await fs.mkdir(logDir,{recursive:true});

export function logger(req,res,next){
    const start = Date.now();
    res.on('finish',()=>{
        const line  = `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now()-start}ms`;
        console.log(line);
        if(toFile){
            fs.appendFile(logFile,line + '\n').catch((err)=>{
            console.log("error writing to log file:",err);
        });
        }
    });
    next();
};