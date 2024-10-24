import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Sites } from '../sites/sites.entitty';

@Entity({ schema: 'Bakerij' })
export class DefaultOrders {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Sites, (site) => site.id)
  @JoinColumn({ name: 'sites_id' })
  site: Sites;

  @Column({ length: 10 })
  day_of_week: string;
}
