import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
    IsEnum,
    IsInt,
    IsOptional,
    IsString,
    IsUUID,
    Max,
    Min,
} from 'class-validator';
import { StatutChantier } from '../../common/types';

export class QueryChantierDto {
    @ApiPropertyOptional({ enum: StatutChantier })
    @IsEnum(StatutChantier)
    @IsOptional()
    statut?: StatutChantier;

    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    ville?: string;

    @ApiPropertyOptional()
    @IsUUID()
    @IsOptional()
    chefChantierId?: string;

    @ApiPropertyOptional({ default: 1 })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @IsOptional()
    page?: number = 1;

    @ApiPropertyOptional({ default: 10 })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    @IsOptional()
    limit?: number = 10;
}