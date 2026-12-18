import { pool } from '../config/db.js';

export async function createSender(username,email,passwordHash) {
    try{
        const [result] =await pool.execute(
            'INSERT INTO senders (username,email,password_hash) value(?,?,?)',
            [username,email,passwordHash]
        );
        return result.insertId;
    } catch(err) {
        if (err.code === 'ER_DUP_ENTRY'){
            const conflict = new Error('Username or email already exists');
            conflict.status = 409;
            throw conflict;
        }
        throw err;
    }
}

export async function findByEmail(email) {
    const [rows] = await pool.execute(
        'SELECT id,username,email,password_hash,created_at FROM senders WHERE email = ?',
        [email]
    );
    return rows[0] ?? null;
}

export async function findById(id) {
    const [rows] = await pool.execute(
        'SELECT id,username,email,created_at FROM senders WHERE id = ?',
        [id]
    );
    return rows[0] ?? null;
}

export async function findByUsername(username) {
    const [rows] = await pool.execute(
        'SELECT id,username from senders where username = ?',
        [username]
    );
    return rows[0] ?? null;
}