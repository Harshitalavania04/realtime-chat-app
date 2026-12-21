import { Router } from "express";
import { requireAuth } from '../middleware/requireAuth.js';
import { requireGroupMember} from '../middleware/requireGroupMember.js';
import { validate } from '../middleware/validate.js';
import { createGroupSchema,addMemberSchema } from "../validators/group.validator.js";
import { createGroup,listMyGroups,addGroupMember } from '../controllers/group.controller.js';
import  messageRoutes from '../routes/message.routes.js';


const router = Router();

router.use(requireAuth);

router.post('/',validate(createGroupSchema),createGroup);
router.get('/',listMyGroups);
router.post('/:groupId/members',requireGroupMember,validate(addMemberSchema),addGroupMember);
router.use('/:groupId/messages',requireGroupMember,messageRoutes);

export default router;