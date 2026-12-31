import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { Chantier } from './chantier.entity';
import { ChantiersController } from './chantiers.controller';
import { ChantiersService } from './chantiers.service';

@Module({
    imports: [TypeOrmModule.forFeature([Chantier]), UsersModule],
    controllers: [ChantiersController],
    providers: [ChantiersService],
    exports: [ChantiersService, TypeOrmModule],
})
export class ChantiersModule { }