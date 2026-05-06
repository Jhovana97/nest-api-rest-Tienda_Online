import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrdenService } from './orden.service';
import { OrdenController } from './orden.controller';
import { Orden } from './entities/orden.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Orden])], // 👈 ESTO FALTABA
  controllers: [OrdenController],
  providers: [OrdenService],
  exports: [TypeOrmModule], //  opcional pero recomendable si se usa en otros módulos
})
export class OrdenModule { }
