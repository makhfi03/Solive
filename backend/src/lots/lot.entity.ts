import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Chantier } from '../chantiers/chantier.entity';

@Entity('lots_techniques')
export class LotTechnique {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 120 })
    nom: string;

    @Column({ name: 'budget_prevu', type: 'float' })
    budgetPrevu: number;

    @Column({ type: 'int', default: 0 })
    avancement: number;

    @Column({ name: 'chantier_id', type: 'uuid' })
    chantierId: string;

    @ManyToOne(() => Chantier, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'chantier_id' })
    chantier: Chantier;
}