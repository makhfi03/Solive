import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { StatutChantier } from '../common/types';
import { User } from '../users/user.entity';

@Entity('chantiers')
export class Chantier {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 150 })
    nom: string;

    @Column({ type: 'varchar', length: 100 })
    ville: string;

    @Column({ type: 'varchar', length: 255 })
    adresse: string;

    @Column({
        type: 'enum',
        enum: StatutChantier,
        default: StatutChantier.PLANIFIE,
    })
    statut: StatutChantier;

    @Column({ name: 'date_debut', type: 'date' })
    dateDebut: Date;

    @Column({ name: 'date_fin_prevue', type: 'date' })
    dateFinPrevue: Date;

    @Column({ name: 'avancement_global', type: 'float', default: 0 })
    avancementGlobal: number;

    @Column({ name: 'conducteur_id', type: 'uuid' })
    conducteurId: string;

    @ManyToOne(() => User, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'conducteur_id' })
    conducteur: User;

    @Column({ name: 'chef_chantier_id', type: 'uuid', nullable: true })
    chefChantierId: string | null;

    @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'chef_chantier_id' })
    chefChantier: User | null;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}