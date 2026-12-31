import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Query,
    Req,
    UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtPayload, PaginatedResponse, Role } from '../common/types';
import { Chantier } from './chantier.entity';
import { ChantiersService } from './chantiers.service';
import { CreateChantierDto } from './dto/create-chantier.dto';
import { QueryChantierDto } from './dto/query-chantier.dto';
import { UpdateChantierDto } from './dto/update-chantier.dto';

@ApiTags('Chantiers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('chantiers')
export class ChantiersController {
    constructor(private readonly chantiersService: ChantiersService) { }

    @Post()
    @Roles(Role.CONDUCTEUR, Role.ADMIN)
    @ApiOperation({ summary: 'Créer un chantier (CONDUCTEUR, ADMIN)' })
    create(
        @Body() dto: CreateChantierDto,
        @Req() req: { user: JwtPayload },
    ): Promise<Chantier> {
        return this.chantiersService.create(dto, req.user);
    }

    @Get()
    @ApiOperation({ summary: 'Liste paginée et filtrée des chantiers' })
    findAll(
        @Query() query: QueryChantierDto,
        @Req() req: { user: JwtPayload },
    ): Promise<PaginatedResponse<Chantier>> {
        return this.chantiersService.findAll(query, req.user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Détail d’un chantier' })
    findOne(
        @Param('id', ParseUUIDPipe) id: string,
        @Req() req: { user: JwtPayload },
    ): Promise<Chantier> {
        return this.chantiersService.findOne(id, req.user);
    }

    @Patch(':id')
    @Roles(Role.CONDUCTEUR, Role.ADMIN)
    @ApiOperation({ summary: 'Mettre à jour un chantier (CONDUCTEUR, ADMIN)' })
    update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dto: UpdateChantierDto,
    ): Promise<Chantier> {
        return this.chantiersService.update(id, dto);
    }

    @Delete(':id')
    @Roles(Role.CONDUCTEUR, Role.ADMIN)
    @ApiOperation({ summary: 'Supprimer un chantier (CONDUCTEUR, ADMIN)' })
    remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        return this.chantiersService.remove(id);
    }
}