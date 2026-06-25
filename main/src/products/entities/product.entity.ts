import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("products")
export class Product {

    @PrimaryGeneratedColumn()
    id!: number;
    @Column({ type: "varchar", length: 255 })
    title!: string;
    @Column()
    image!: string;
    @Column({ default: 0 })
    like!: number;
}
