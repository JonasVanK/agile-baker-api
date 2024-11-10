import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { DefaultOrders } from '../default-orders/default-orders.entity';
import { Sites } from '../sites/sites.entity';

export default class CreateDefaultOrders implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const sites = await connection.getRepository(Sites).find();

    if (sites.length === 0) {
      console.error('Er zijn geen bestaande sites om de seeder uit te voeren.');
      return;
    }

    const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

    const defaultOrdersData = sites.flatMap(site => 
      daysOfWeek.map(day => ({
        site,
        day_of_week: day,
      }))
    );

    await connection
      .createQueryBuilder()
      .insert()
      .into(DefaultOrders)
      .values(defaultOrdersData)
      .execute();
  }
}
