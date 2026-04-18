import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { UserRole } from '../entities/User';

const userService = new UserService();

export class UserController {
    async getUser(req: Request, res: Response) {
        try {
            const targetId = parseInt(<string>req.params.id);
            const requester = req.user!;

            if (requester.role !== UserRole.ADMIN && requester.id !== targetId) {
                return res.status(403).json({ message: 'Доступ запрещен' });
            }

            const user = await userService.getUserById(targetId);
            res.json(user);
        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }

    async getAllUsers(req: Request, res: Response) {
        try {
            const users = await userService.getAllUsers();
            res.json(users);
        } catch (error: any) {
            res.status(500).json({ message: 'Внутренняя ошибка сервера' });
        }
    }

    async blockUser(req: Request, res: Response) {
        try {
            const targetId = parseInt(<string>req.params.id);
            console.log(targetId)

            const requester = req.user!;

            if (requester.role !== UserRole.ADMIN && requester.id !== targetId) {
                return res.status(403).json({ message: 'Доступ запрещен' });
            }

            const result = await userService.blockUser(targetId);
            res.json(result);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }
}
