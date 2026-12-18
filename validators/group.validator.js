import { z } from 'zod' ;

export const createGroupSchema = z.object({
    name : z
    .string()
    .trim()
    .min(1,'min ek character to hona chahiye')
    .max(100,'not maximum than 100 characters'),
});

export const addMemberSchema = z.object({
    username : z
    .string()
    .trim()
    .min(1,'at least ek character ka username')
    .max(30,'at max 30 characters rakho jyada nahi'),
});