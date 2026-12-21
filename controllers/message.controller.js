import { createMessage,getMessages } from "../models/message.model.js";

export async function sendMessage(req,res,next){
    try{
        const message = await createMessage(req.group.id,req.user.id,req.body.content);
        res.status(201).json({message});
    }catch(err){
        next(err);
    }
}

export async function getHistory(req,res,next){
    try{
        const { limit,before } = req.validatedQuery;
        const result = await getMessages(req.group.id, {before : before ?? null,limit});
        res.json(result);
    }catch(err){
        next(err);
    }
}