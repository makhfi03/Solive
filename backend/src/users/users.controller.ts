import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { ApiOperation, ApiQuery, ApiTags } from "@nestjs/swagger";
import { Role, UserProfile } from "../common/types";
import { CreateUserDto } from "./dto/create-user.dto";
import { UsersService } from "./users.service";

@ApiTags('Users')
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