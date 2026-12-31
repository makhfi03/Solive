import { ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsDateString,
    IsEnum,
    IsOptional,
    IsString,
    IsUUID,
} from 'class-validator';
import { StatutChantier } from '../../common/types';

export class UpdateChantierDto {
    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    nom?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    ville?: string;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    adresse?: string;

    @ApiPropertyOptional({ enum: StatutChantier })
    @IsEnum(StatutChantier)
    @IsOptional()
    statut?: StatutChantier;

    @ApiPropertyOptional()
    @IsDateString()
    @IsOptional()
    dateDebut?: string;

    @ApiPropertyOptional()
    @IsDateString()
    @IsOptional()
    dateFinPrevue?: string;

    @ApiPropertyOptional({ nullable: true })
    @IsUUID()
    @IsOptional()
    chefChantierId?: string | null;
}