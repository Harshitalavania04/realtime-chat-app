import { z } from 'zod';

export const registerSchema = z.object({
    username: z
    .string()
    .trim()
    .min(3,'username minimum 3 characters ka ho')
    .max(30,'username maximum 30 characters ka ho')
    .regex(/^[a-zA-Z0-9_]+$/,'username mein sirf letters numbers or _ allowed hai'),
    email: z
    .string()
    .trim()
    .toLowerCase()
    .email('email sahi format mein do'),
    password: z
    .string()
    .min(8,'minimum length of password is 8 characters')
    .max(72,'password li lenght 72 characters se jyada nahi'),
});

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email('email sahi format mein do'),
    password: z.string().min(1,'minimum 1 character required').max(72,'password cannot be more than 72 characters'),
});