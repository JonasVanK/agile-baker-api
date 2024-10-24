import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'Bakerij' })
export class Products {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 45 })
  productName: string;

  @Column('decimal')
  price: number;

  @Column('text')
  image: string;
}
