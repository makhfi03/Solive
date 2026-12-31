import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Max,
    Min,
} from 'class-validator';

export class CreateLotDto {
    @ApiProperty({ example: 'Gros œuvre' })
    @IsString()
    @IsNotEmpty()
    nom: string;

    @ApiProperty({ example: 250000 })
    @IsNumber()
    @Min(0)
    budgetPrevu: number;

    @ApiPropertyOptional({ example: 20, minimum: 0, maximum: 100, default: 0 })
    @IsInt()
    @Min(0)
    @Max(100)
    @IsOptional()
    avancement?: number;
}