import { AppDataSource } from '../config/database';
import { User } from '../entities/User';

export class UserService {
    private userRepository = AppDataSource.getRepository(User);

    async getUserById(id: number) {
        const user = await this.userRepository.findOne({
            where: { id },
            select: ['id', 'firstName', 'lastName', 'patronymic', 'dateOfBirth', 'email', 'role', 'isActive', 'createdAt']
        });
        if (!user) throw new Error('Пользователь не найден');
        return user;
    }

    async getAllUsers() {
        return await this.userRepository.find({
            select: ['id', 'firstName', 'lastName', 'patronymic', 'email', 'role', 'isActive']
        });
    }

    async blockUser(id: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) throw new Error('Пользователь не найден');

        user.isActive = false;
        await this.userRepository.save(user);
        return { message: 'Пользователь успешно заблокирован' };
    }
}
