import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';

import { Orden } from '../../orden/entities/orden.entity';

@Entity()
export class Clientes {
    @PrimaryGeneratedColumn()
    idClientes: number;

    @Column()
    nombres: string;

    @Column()
    paterno: string;

    @Column()
    materno: string;

    @Column({ unique: true })
    email: string;

    @OneToMany(() => Orden, (orden) => orden.cliente)
    ordenes: Orden[];

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date;
}