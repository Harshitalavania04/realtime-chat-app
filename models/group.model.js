import { pool } from '../config/db.js';

export async function createGroupWithCreator(name,creatorId){
    const conn = await pool.getConnection();

    try{
        await conn.beginTransaction();
        
        const [groupResult] = await conn.execute(
            'INSERT INTO chat_groups(name,created_by) values(?,?) ',
            [name,creatorId]
        );
        const groupId = groupResult.insertId;

        await conn.execute(
            'INSERT INTO group_members(group_id,sender_id) values(?,?) ',
            [groupId,creatorId]
        );

        await conn.commit();
        return groupId;
    }catch(err){
        await conn.rollback();
        throw err;
    }finally{
        conn.release();
    }
}

export async function findGroupById(groupId){
    const [rows] = await pool.execute(
        'SELECT id,name,created_by,created_at FROM chat_groups WHERE id=?',
        [groupId]
    );
    return rows[0] ?? null;
}

export async function isMember(groupId,senderId){
    const [rows] = await pool.execute(
        'SELECT 1 FROM group_members where group_id =? and sender_id =? ',
        [groupId,senderId]
    );
    return rows.length > 0;
}

export async function listGroupsForSender(senderId){
    const [rows] = await pool.execute(
        'SELECT g.id,g.name,g.created_at FROM group_members gm JOIN chat_groups g ON g.id=gm.group_id WHERE gm.sender_id=? ORDER BY g.id dESC',
        [senderId]
    );
    return rows;
}

export async function addMember(groupId,senderId) {
    try{
        await pool.execute(
            'INSERT INTO group_members(group_id,sender_id) VALUES(?,?) ',
            [groupId,senderId]
        );
    }catch(err){
        if(err.code === 'ER_DUP_ENTRY'){
            const conflict = new Error('Ye sender pehle se is group ka member hai');
            conflict.status = 409;
            throw conflict;
        }
        throw err;
    }
}