import { AppDataSource } from '../config/database';
import { User, UserRole } from '../entities/User';
import bcrypt from 'bcryptjs';

async function createAdmin() {
    try {
        await AppDataSource.initialize();

        const userRepository = AppDataSource.getRepository(User);
        const adminEmail = 'admin@system.com';

        const existingAdmin = await userRepository.findOneBy({ email: adminEmail });
        if (existingAdmin) {
            console.log(`Администратор с email ${adminEmail} уже существует!`);
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash('admin123', 10);
        const admin = userRepository.create({
            firstName: 'Super',
            lastName: 'Admin',
            patronymic: "Admin",
            dateOfBirth: '2005-02-10',
            email: adminEmail,
            password: hashedPassword,
            role: UserRole.ADMIN,
        });

        await userRepository.save(admin);
        console.log('Администратор успешно создан!');
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: admin123`);

        process.exit(0);
    } catch (error) {
        console.error('Ошибка при создании администратора:', error);
        process.exit(1);
    }
}

createAdmin();
