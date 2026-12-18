import { createGroupWithCreator,listGroupsForSender,addMember} from '../models/group.model.js';
import { findByUsername } from '../models/sender.model.js';

export async function createGroup(req,res,next){
    try{ 
        const {name} = req.body;
        const id = await createGroupWithCreator(name,req.user.id);
        
        res.status(201).json({group: {id,name} });
   }catch(err){
    next(err);
   }
} 

export async function listMyGroups(req,res,next){
    try{
        const groups = await listGroupsForSender(req.user.id);
        res.json({groups});
    }catch(err){
        next(err);
    }
}

export async function addGroupMember(req,res,next){
    try{
        const {username} = req.body;

        const sender = await findByUsername(username);
        if(!sender){
            const err = new Error('Aisa sender nahi mila');
            err.status = 404;
            throw err;
        }
        await addMember(req.group.id,sender.id);
        res.status(201).json({member : {id : sender.id ,username : sender.username}});
    }catch(err){
        next(err);
    }
}