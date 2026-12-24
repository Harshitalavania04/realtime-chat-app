import { rateLimit } from 'express-rate-limit';

function tooManyRequests(message){
    return (req,res,next) =>{
        const err = new Error(message);
        err.status = 429;
        next(err);
    };
}

export const apiLimiter = rateLimit({
    windowMs : 15*60*100 ,
    limit : 100,
    standardHeaders : 'draft-7',
    legacyHeaders : false,
    handler : tooManyRequests('Bahut zyada requests, thodi der baad try karo'),
});

export const loginLimiter = rateLimit({
    windowMs : 15*60*1000 ,
    limit : 10,
    skipSuccessfulRequests : true,
    standardHeaders : 'draft-7',
    legacyHeaders : false,
    handler : tooManyRequests('Bahut zyada login attempts, 15 minute baad try karo'),
});

export const registerLimiter = rateLimit({
    windowMs : 60 * 60 * 1000,
    limit :  10,
    standardHeaders : 'draft-7',
    legacyHeaders : false,
    handler : tooManyRequests('Bahut zyada accounts bane, ek ghante baad try karo'),
});