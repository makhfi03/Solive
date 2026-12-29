import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../common/types';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 100 })
    nom: string;

    @Column({ type: 'varchar', length: 150, unique: true })
    email: string;

    @Column({ name: 'password_hash', type: 'varchar', select: false })
    passwordHash: string;

    @Column({ type: 'enum', enum: Role, default: Role.CHEF_CHANTIER })
    role: Role;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}