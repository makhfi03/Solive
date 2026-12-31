import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsDateString,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUUID,
} from 'class-validator';
import { StatutChantier } from '../../common/types';

export class CreateChantierDto {
    @ApiProperty({ example: 'Résidence Al Amal' })
    @IsString()
    @IsNotEmpty()
    nom: string;

    @ApiProperty({ example: 'Casablanca' })
    @IsString()
    @IsNotEmpty()
    ville: string;

    @ApiProperty({ example: 'Boulevard Anfa, Lot 12' })
    @IsString()
    @IsNotEmpty()
    adresse: string;

    @ApiPropertyOptional({ enum: StatutChantier, default: StatutChantier.PLANIFIE })
    @IsEnum(StatutChantier)
    @IsOptional()
    statut?: StatutChantier;

    @ApiProperty({ example: '2026-01-15' })
    @IsDateString()
    dateDebut: string;

    @ApiProperty({ example: '2026-12-30' })
    @IsDateString()
    dateFinPrevue: string;

    @ApiPropertyOptional({ example: 'uuid-du-chef-de-chantier' })
    @IsUUID()
    @IsOptional()
    chefChantierId?: string;
}