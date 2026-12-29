import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    MinLength,
} from 'class-validator';
import { Role } from '../../common/types';

export class CreateUserDto {
    @ApiProperty({ example: 'Ghita Makhfi' })
    @IsString()
    @IsNotEmpty()
    nom: string;

    @ApiProperty({ example: 'ghita@solive.com'})
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ example: 'password123!' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiPropertyOptional({ enum: Role, default: Role.CHEF_CHANTIER })
    @IsEnum(Role)
    @IsOptional()
    role?: Role;
}