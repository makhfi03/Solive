import {
    BadRequestException,
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload, PaginatedResponse, Role } from '../common/types';
import { UsersService } from '../users/users.service';
import { Chantier } from './chantier.entity';
import { CreateChantierDto } from './dto/create-chantier.dto';
import { QueryChantierDto } from './dto/query-chantier.dto';
import { UpdateChantierDto } from './dto/update-chantier.dto';

@Injectable()
export class ChantiersService {
    constructor(
        @InjectRepository(Chantier)
        private readonly chantiersRepository: Repository<Chantier>,
        private readonly usersService: UsersService,
    ) { }

    async create(
        dto: CreateChantierDto,
        currentUser: JwtPayload,
    ): Promise<Chantier> {
        if (new Date(dto.dateFinPrevue) < new Date(dto.dateDebut)) {
            throw new BadRequestException(
                'La date de fin prévue doit être postérieure à la date de début',
            );
        }

        if (dto.chefChantierId) {
            const chef = await this.usersService.findById(dto.chefChantierId);
            if (chef.role !== Role.CHEF_CHANTIER) {
                throw new BadRequestException(
                    'L’utilisateur affecté doit avoir le rôle CHEF_CHANTIER',
                );
            }
        }

        const chantier = this.chantiersRepository.create({
            ...dto,
            dateDebut: new Date(dto.dateDebut),
            dateFinPrevue: new Date(dto.dateFinPrevue),
            conducteurId: currentUser.sub,
            chefChantierId: dto.chefChantierId ?? null,
        });

        return this.chantiersRepository.save(chantier);
    }

    async findAll(
        query: QueryChantierDto,
        currentUser: JwtPayload,
    ): Promise<PaginatedResponse<Chantier>> {
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;

        const qb = this.chantiersRepository
            .createQueryBuilder('chantier')
            .leftJoinAndSelect('chantier.conducteur', 'conducteur')
            .leftJoinAndSelect('chantier.chefChantier', 'chefChantier')
            .orderBy('chantier.createdAt', 'DESC');

        if (currentUser.role === Role.CHEF_CHANTIER) {
            qb.andWhere('chantier.chefChantierId = :chefId', {
                chefId: currentUser.sub,
            });
        } else if (query.chefChantierId) {
            qb.andWhere('chantier.chefChantierId = :chefId', {
                chefId: query.chefChantierId,
            });
        }

        if (query.statut) {
            qb.andWhere('chantier.statut = :statut', { statut: query.statut });
        }

        if (query.ville) {
            qb.andWhere('LOWER(chantier.ville) LIKE LOWER(:ville)', {
                ville: `%${query.ville}%`,
            });
        }

        const [items, total] = await qb
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();

        return { items, total, page, limit };
    }

    async findOne(id: string, currentUser: JwtPayload): Promise<Chantier> {
        const chantier = await this.chantiersRepository.findOne({
            where: { id },
            relations: {
                conducteur: true,
                chefChantier: true,
            },
        });

        if (!chantier) {
            throw new NotFoundException(`Chantier ${id} introuvable`);
        }

        if (
            currentUser.role === Role.CHEF_CHANTIER &&
            chantier.chefChantierId !== currentUser.sub
        ) {
            throw new ForbiddenException(
                'Accès refusé : vous n’êtes pas affecté à ce chantier',
            );
        }

        return chantier;
    }

    async update(id: string, dto: UpdateChantierDto): Promise<Chantier> {
        const chantier = await this.chantiersRepository.findOne({ where: { id } });
        if (!chantier) {
            throw new NotFoundException(`Chantier ${id} introuvable`);
        }

        if (dto.chefChantierId) {
            const chef = await this.usersService.findById(dto.chefChantierId);
            if (chef.role !== Role.CHEF_CHANTIER) {
                throw new BadRequestException(
                    'L’utilisateur affecté doit avoir le rôle CHEF_CHANTIER',
                );
            }
        }

        const dateDebut = dto.dateDebut
            ? new Date(dto.dateDebut)
            : chantier.dateDebut;
        const dateFinPrevue = dto.dateFinPrevue
            ? new Date(dto.dateFinPrevue)
            : chantier.dateFinPrevue;

        if (dateFinPrevue < dateDebut) {
            throw new BadRequestException(
                'La date de fin prévue doit être postérieure à la date de début',
            );
        }

        Object.assign(chantier, {
            ...dto,
            dateDebut,
            dateFinPrevue,
        });

        return this.chantiersRepository.save(chantier);
    }

    async remove(id: string): Promise<void> {
        const chantier = await this.chantiersRepository.findOne({ where: { id } });
        if (!chantier) {
            throw new NotFoundException(`Chantier ${id} introuvable`);
        }
        await this.chantiersRepository.remove(chantier);
    }
}