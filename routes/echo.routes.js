import {Router} from 'express';
import {getEcho} from '../controllers/echo.controller.js';

const router = Router();

router.post('/',getEcho);

export default router;