import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrdenProducto } from './entities/orden-producto.entity';
import { Orden } from '../orden/entities/orden.entity';
import { Producto } from '../producto/entities/producto.entity';

import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';

@Injectable()
export class OrdenProductoService {
  constructor(
    @InjectRepository(OrdenProducto)
    private opRepo: Repository<OrdenProducto>,

    @InjectRepository(Orden)
    private ordenRepo: Repository<Orden>,

    @InjectRepository(Producto)
    private productoRepo: Repository<Producto>,
  ) {}

  findAll() {
    return this.opRepo.find({
      relations: ['orden', 'producto'],
    });
  }

  async findOne(id: number) {
    const op = await this.opRepo.findOne({
      where: { idOrdenProducto: id },
      relations: ['orden', 'producto'],
    });

    if (!op) {
      throw new NotFoundException('OrdenProducto no encontrado');
    }

    return op;
  }

  async create(dto: CreateOrdenProductoDto) {
    const orden = await this.ordenRepo.findOne({
      where: { idOrden: dto.idOrden },
    });

    if (!orden) {
      throw new NotFoundException('Orden no encontrada');
    }

    const producto = await this.productoRepo.findOne({
      where: { idProducto: dto.idProducto },
    });

    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    const op = this.opRepo.create({
      cantidad: dto.cantidad,
      precio_unitario: dto.precio_unitario,
      orden,
      producto,
    });

    return this.opRepo.save(op);
  }

  async update(id: number, dto: UpdateOrdenProductoDto) {
    const op = await this.findOne(id);

    Object.assign(op, dto);

    return this.opRepo.save(op);
  }

  async remove(id: number) {
    const op = await this.findOne(id);
    return this.opRepo.remove(op);
  }
}