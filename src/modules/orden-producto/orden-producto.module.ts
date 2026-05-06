import { Module } from '@nestjs/common';
import { OrdenProductoService } from './orden-producto.service';
import { OrdenProductoController } from './orden-producto.controller';

@Module({
  controllers: [OrdenProductoController],
  providers: [OrdenProductoService],
})
export class OrdenProductoModule {}
