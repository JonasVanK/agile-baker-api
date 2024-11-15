import { Field, Float, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@ObjectType()
@Entity({ schema: "Bakerij", name: "products" })
export class Product {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    productName: string;

    @Field(() => Float)
    @Column()
    price: number;

    @Field()
    @Column()
    image: string;

    @Field()
    @Column()
    dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
}
