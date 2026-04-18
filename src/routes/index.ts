import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { UserController } from '../controllers/user.controller';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();
const authController = new AuthController();
const userController = new UserController();

router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/users/:id', authenticate, userController.getUser);
router.get('/users', authenticate, requireAdmin, userController.getAllUsers);
router.patch('/users/:id/block', authenticate, userController.blockUser);

export default router;
