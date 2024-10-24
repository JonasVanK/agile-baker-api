import { Entity, Column, PrimaryColumn, OneToOne, JoinColumn } from 'typeorm';
import { People } from '../people/people.entity';

@Entity({ schema: 'Bakerij' })
export class Employees {
  @PrimaryColumn()
  people_id: number;

  @Column()
  isAdmin: boolean;

  @Column('text')
  password: string;

  @Column('text')
  image: string;

  @Column({ default: true })
  active: boolean;

  @Column()
  difficulty: boolean;

  @OneToOne(() => People)
  @JoinColumn({ name: 'people_id' })
  people: People;
}