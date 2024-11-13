import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import 'reflect-metadata';
import { People } from './peopleEntity';

@Entity({ schema: 'Bakerij', name: 'employees' })
export class Employee {
    @PrimaryColumn("int") 
    peopleId: number;

    isAdmin: boolean;

    password: string;

    image: string;

    active: boolean;

    difficulty: boolean;

    person: People;
}
