import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';

import { Clientes } from '../../clientes/entities/cliente.entity';
import { OrdenProducto } from '../../orden-producto/entities/orden-producto.entity';

@Entity()
export class Orden {
    @PrimaryGeneratedColumn()
    idOrden: number;

    @Column()
    estado: string;

    @Column('decimal')
    total: number;

    @ManyToOne(() => Clientes, (cliente) => cliente.ordenes)
    cliente: Clientes;

    @OneToMany(() => OrdenProducto, (op) => op.orden)
    productos: OrdenProducto[];

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date;
} 
