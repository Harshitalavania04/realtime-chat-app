import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { loginLimiter,registerLimiter } from '../middleware/rateLimiter.js';
import { registerSchema,loginSchema } from '../validators/auth.validator.js';
import { register,login,me } from '../controllers/auth.controller.js';

const router = Router();

router.post('/register',registerLimiter,validate(registerSchema),register);
router.post('/login',loginLimiter,validate(loginSchema),login);
router.get('/me',requireAuth,me);

export default router;