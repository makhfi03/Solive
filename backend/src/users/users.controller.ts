import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiQuery,
    ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Role, UserProfile } from '../common/types';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post()
    @ApiOperation({ summary: 'Creer un compte utilisateur (ADMIN)' })
    create(@Body() dto: CreateUserDto): Promise<UserProfile> {
        return this.usersService.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'Lister les utilisateurs (filtrable par rôle)' })
    @ApiQuery({ name: 'role', enum: Role, required: false })
    findAll(@Query('role') role?: Role): Promise<UserProfile[]> {
        return this.usersService.findAll(role);
    }
}