import { z } from 'zod';

export const sendMessageSchema = z.object({
    content: z
    .string()
    .trim()
    .min(1,'minimum ek chracter ka message rakho')
    .max(2000,'maximum 2000 characters ek baar mein allowed nahi'),
});

export const historyQuerySchema = z.object({
    limit : z.coerce
    .number()
    .int('limit poora number hona chahiye')
    .min(1,'limit kam se kam 1')
    .max(50,'limit 50 se zyada nahi')
    .default(20),
    before: z.coerce
    .number()
    .int('before poora number hona chahiye')
    .positive('before ek sahi message id ho')
    .optional(),
});