import { ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsInt,
    IsNumber,
    IsOptional,
    IsString,
    Max,
    Min,
} from 'class-validator';

export class UpdateLotDto {
    @ApiPropertyOptional()
    @IsString()
    @IsOptional()
    nom?: string;

    @ApiPropertyOptional()
    @IsNumber()
    @Min(0)
    @IsOptional()
    budgetPrevu?: number;

    @ApiPropertyOptional({ minimum: 0, maximum: 100 })
    @IsInt()
    @Min(0)
    @Max(100)
    @IsOptional()
    avancement?: number;
}