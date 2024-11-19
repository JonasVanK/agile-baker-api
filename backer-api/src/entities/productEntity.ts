import { Field, Float, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@ObjectType()
@Entity({ schema: "Bakerij", name: "products" })
export class products {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id!: number;

    @Field()
    @Column()
    product_name!: string;

    @Field(() => Float)
    @Column()
    price!: number;

    @Field()
    @Column()
    image!: string;

    @Field()
    @Column()
    day_of_week!: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
}
