import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Clientes } from './entities/cliente.entity';

import { ClienteService } from './clientes.service';
import { ClienteController } from './clientes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Clientes])],
  controllers: [ClienteController],
  providers: [ClienteService],
  exports: [TypeOrmModule],
})
export class ClienteModule {}