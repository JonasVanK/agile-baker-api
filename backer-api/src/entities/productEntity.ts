import { Field, Float, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@ObjectType()
@Entity({ schema: "Bakerij", name: "products" })
export class products {
    
    @PrimaryGeneratedColumn()
    id!: number;

   
    @Column()
    product_name!: string;

    
    @Column()
    price!: number;

    
    @Column()
    image!: string;

   
    @Column()
    day_of_week!: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
}
