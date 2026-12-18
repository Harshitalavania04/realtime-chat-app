import { findGroupById,isMember } from '../models/group.model.js';

function httpError(status,message) {
    const err = new Error(message);
    err.status = status;
    throw err;
}

export async function requireGroupMember(req,res,next){
    try{
        const raw = req.params.groupId;

        if(!/^\d+$/.test(raw)){
            throw httpError(400,'groupId ek number hona chahiye');        
        }
        const groupId= Number(raw);

        const group = await findGroupById(groupId);

        if(!group){
            throw httpError(404,'Group nahi mila');
        }

        const member = await isMember(groupId,req.user.id);

        if(!member){
            throw httpError(403,'Tum is group ke member nahi ho');
        }

        req.group = group;
        next();
   }catch(err){
    next(err);
   }
} 
              