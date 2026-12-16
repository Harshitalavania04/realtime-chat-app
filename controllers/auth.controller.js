import bcrypt from 'bcrypt';
import {createSender,findByEmail,findById} from '../models/sender.model.js';
import { signToken } from '../config/jwt.js';

const SALT_ROUNDS=10;
const DUMMY_HASH= await bcrypt.hash('dummy-password-for-timing',SALT_ROUNDS);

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

export async function login(req,res,next){
    try{
        const {email,password} = req.body;

        const sender = await findByEmail(email);

        const hashToCheck = sender? sender.password_hash : DUMMY_HASH;
        const passwordOk = await bcrypt.compare(password,hashToCheck);

        if(!sender || !passwordOk){
            const err = new Error('Email ya Password galat hai');
            err.status = 401;
            throw err;
        }

        const token = signToken(sender);

        res.json({
            token,
            sender: {id: sender.id, username: sender.username, email: sender.email},
        });
    }catch(err){
        next(err);
    }
}

export async function me(req,res,next){
    try{
        const sender = await findById(req.user.id);

        if(!sender){
            const err = new Error('Sender ka account ab maujood nahi hai');
            err.status=401;
            throw err;
        }
        res.json({sender});
    }catch(err){
        next(err);
    }
}

