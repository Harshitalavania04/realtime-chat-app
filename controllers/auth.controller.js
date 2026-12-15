import bcrypt from 'bcrypt';
import {createSender} from '../models/sender.model.js';

const SALT_ROUNDS=10;

export async function register(req,res,next){
    try{
        const {username,email,password} = req.body;

        const passwordHash = await bcrypt.hash(password,SALT_ROUNDS);

        const id = await createSender(username,email,passwordHash);

        res.status(201).json({sender: { id,username,email }});
    }catch(err){
        next(err);
    }
}