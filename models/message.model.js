import { pool } from '../config/db.js';

const MESSAGE_SELECT = 'SELECT m.id, m.group_id, m.sender_id, m.content, m.created_at, s.username FROM messages m LEFT JOIN senders s ON s.id = m.sender_id';

function toMessage(row){
    return {
        id : Number(row.id),
        groupId : row.group_id,
        content : row.content,
        createdAt : row.created_at,
        sender : row.sender_id === null ? null : {id : row.sender_id , username : row.username},
    };
}

export async function createMessage(groupId,senderId,content){
    const [result] = await pool.execute(
        'INSERT INTO messages (group_id,sender_id,content) values(?,?,?)',
        [groupId,senderId,content]
    );

    const [rows] = await pool.execute(`${MESSAGE_SELECT} WHERE m.id = ?`,[result.insertId]);
    return toMessage(rows[0]);
}

export async function getMessages(groupId, { before = null,limit = 20} = {}){
    const safeLimit =  Math.min(Math.max(Number(limit) || 20,1),50);

    const params = [groupId];
    let beforeClause = '';
    if(before !== null){
        beforeClause = 'AND m.id < ?';
        params.push(before);
    }

    const [rows] = await pool.execute(
        `${MESSAGE_SELECT} WHERE m.group_id = ? ${beforeClause} ORDER BY m.id DESC LIMIT ${safeLimit +1}`, params);

    const hasMore = rows.length > safeLimit;
    const page = hasMore ? rows.slice(0,safeLimit) : rows;
    const messages = page.map(toMessage);
    const nextCursor = hasMore ? messages[messages.length -1].id : null;

    return { messages, nextCursor, hasMore };

}                                             