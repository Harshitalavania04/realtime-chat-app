import { Router } from  'express';
import { validate } from '../middleware/validate.js';
import { sendMessageSchema,historyQuerySchema } from '../validators/message.validator.js';
import { sendMessage,getHistory } from '../controllers/message.controller.js';

const router = Router();

router.post('/',validate(sendMessageSchema),sendMessage);
router.get('/',validate(historyQuerySchema,'query'),getHistory);

export default router;