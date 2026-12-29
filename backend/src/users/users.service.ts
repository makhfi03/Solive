import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Role, UserProfile } from '../common/types';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) { }

    async create(dto: CreateUserDto): Promise<UserProfile> {
        const existing = await this.usersRepository.findOne({
            where: { email: dto.email },
        });
        if (existing) {
            throw new ConflictException('Un utilisateur avec cet email existe deja');
        }

        const passwordHash = await bcrypt.hash(dto.password, 10);
        const user = this.usersRepository.create({
            nom: dto.nom,
            email: dto.email,
            passwordHash,
            role: dto.role ?? Role.CHEF_CHANTIER,
        });

        const saved = await this.usersRepository.save(user);
        return {
            id: saved.id,
            nom: saved.nom,
            email: saved.email,
            role: saved.role,
            createdAt: saved.createdAt,
        };
    }

    async findAll(role?: Role): Promise<UserProfile[]> {
        return this.usersRepository.find({
            where: role ? { role } : {},
            order: { createdAt: 'DESC' },
        });
    }
    async findById(id: string): Promise<UserProfile> {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException(`Utilisateur ${id} introuvable`);
        }
        return user;
    }
    async findByEmailWithPassword(email: string): Promise<User | null> {
        return this.usersRepository
            .createQueryBuilder('user')
            .addSelect('user.passwordHash')
            .where('user.email = :email', { email })
            .getOne();
    }
}