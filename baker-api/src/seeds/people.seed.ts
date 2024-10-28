import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { People } from '../people/people.entity';

export default class CreatePeople implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const peopleData = [
      { firstname: 'John', lastname: 'Doe' },
      { firstname: 'Jane', lastname: 'Smith' },
      { firstname: 'Jim', lastname: 'Beam' },
      { firstname: 'Jack', lastname: 'Daniels' }
    ];

    await connection
      .createQueryBuilder()
      .insert()
      .into(People)
      .values(peopleData)
      .execute();
  }
}
