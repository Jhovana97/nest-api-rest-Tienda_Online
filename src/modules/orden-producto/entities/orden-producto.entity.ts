import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';

import { Orden } from '../../orden/entities/orden.entity';
import { Producto } from '../../producto/entities/producto.entity';

@Entity()
export class OrdenProducto {
    @PrimaryGeneratedColumn()
    idOrdenProducto: number;

    @Column()
    cantidad: number;

    @Column('decimal')
    precio_unitario: number;

    @ManyToOne(() => Orden, (orden) => orden.productos)
    orden: Orden;

    @ManyToOne(() => Producto, (producto) => producto.ordenesProducto)
    producto: Producto;

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date;
}