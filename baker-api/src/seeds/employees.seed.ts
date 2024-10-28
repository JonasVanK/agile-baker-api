import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { Employees } from '../employees/employees.entity';
import { People } from '../people/people.entity';

export default class CreateEmployees implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const people = await connection.getRepository(People).find();

    if (people.length === 0) {
      console.error('Er zijn geen bestaande people om de seeder uit te voeren.');
      return;
    }

    const employeesData = people.map(person => ({
      people_id: person.id,
      isAdmin: Math.random() < 0.5,
      password: 'password123', // Dummy wachtwoord
      image: 'https://example.com/image.png', // Dummy afbeelding
      active: true,
      difficulty: Math.random() < 0.5
    }));

    await connection
      .createQueryBuilder()
      .insert()
      .into(Employees)
      .values(employeesData)
      .execute();
  }
}
