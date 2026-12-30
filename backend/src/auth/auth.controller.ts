import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { JwtPayload, UserProfile } from '../common/types';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @ApiOperation({ summary: 'Connexion utilisateur et génération du JWT' })
    login(
        @Body() dto: LoginDto,
    ): Promise<{ accessToken: string; user: UserProfile }> {
        return this.authService.login(dto);
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Retourne le profil de l’utilisateur connecté' })
    getMe(@Req() req: { user: JwtPayload }): Promise<UserProfile> {
        return this.authService.getMe(req.user.sub);
    }
}