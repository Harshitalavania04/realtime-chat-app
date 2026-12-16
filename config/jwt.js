import 'dotenv/config';
import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;
const expiresIn = process.env.JWT_EXPIRES_IN || '1d';

if(!secret || secret.length < 32){
    throw new Error('JWT_SECRET .env mein set karo (kam se kam 32 characters)');
}

export function signToken(sender){
    return jwt.sign(
        {sub: String(sender.id),username: sender.username},
        secret,
        { algorithm: 'HS256', expiresIn}
    );
}

export function verifyToken(token){
    return jwt.verify(token,secret,{algorithms: ['HS256']});
}