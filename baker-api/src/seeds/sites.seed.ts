import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { Sites } from '../sites/sites.entity';

export default class CreateSites implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const sitesData = [
      { name: 'Site A' },
      { name: 'Site B' },
      { name: 'Site C' }
    ];

    await connection
      .createQueryBuilder()
      .insert()
      .into(Sites)
      .values(sitesData)
      .execute();
  }
}
