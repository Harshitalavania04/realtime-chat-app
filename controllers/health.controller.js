import {pool} from '../config/db.js';

export function getHealth(req,res){
    res.json({status:'ok', uptime:process.uptime() });
}

export async function getDbHealth(req,res,next){
    try{
        const [rows] = await pool.execute('SELECT 1 AS ok,CONNECTION_ID() AS connection_id');
        res.json({ db: 'connected', ... rows[0] });
    }catch(err){
        next(err);
    }
}

