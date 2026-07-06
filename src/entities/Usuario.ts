import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

// Está classe representa uma entidade....
@Entity()
export class Usuario{

    @PrimaryGeneratedColumn() 
    id!: number; 

    @Column()
    nome!: string;

    @Column()
    cpf!: string;

    @Column()
    telefone!: string;

    @Column()
    email!: string;
    
}