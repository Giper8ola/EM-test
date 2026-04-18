import { AppDataSource } from '../config/database';
import { User, UserRole } from '../entities/User'; // <-- Добавили импорт UserRole
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export class AuthService {
    private userRepository = AppDataSource.getRepository(User);

    async register(userData: Partial<User>) {
        const existingUser = await this.userRepository.findOneBy({ email: userData.email });
        if (existingUser) throw new Error('Пользователь с таким email уже существует');

        const hashedPassword = await bcrypt.hash(userData.password!, 10);

        const user = this.userRepository.create({
            ...userData,
            password: hashedPassword,
            role: UserRole.USER
        });

        await this.userRepository.save(user);
        const { password, ...result } = user;
        return result;
    }

    async login(email: string, pass: string) {
        const user = await this.userRepository.findOneBy({ email });
        if (!user) throw new Error('Неверный email или пароль');
        if (!user.isActive) throw new Error('Пользователь заблокирован');

        const isMatch = await bcrypt.compare(pass, user.password);
        if (!isMatch) throw new Error('Неверный email или пароль');

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: '1d' }
        );

        return { token, user: { id: user.id, email: user.email, role: user.role } };
    }
}
