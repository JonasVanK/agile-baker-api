import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { People } from './peopleEntity';
import { Field, Int } from 'type-graphql';

@Entity({ schema: 'Bakerij', name: 'employees' })
export class Employee {
    @Field(() => Int)
    @PrimaryGeneratedColumn() 
    peopleId: number;
    @Column()
    isAdmin: boolean;
    @Column()
    password: string;
    @Column()
    image: string;
    @Column()
    active: boolean;
    @Column()
    difficulty: boolean;
    @Column()
    person: People;
}
