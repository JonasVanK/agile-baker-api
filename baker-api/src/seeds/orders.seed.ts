import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { Orders } from '../orders/orders.entity';
import { People } from '../people/people.entity';
import { Employees } from '../employees/employees.entity';
import { Sites } from '../sites/sites.entity';

export default class CreateOrders implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const people = await connection.getRepository(People).find();
    const employees = await connection.getRepository(Employees).find();
    const sites = await connection.getRepository(Sites).find();

    if (people.length === 0 || employees.length === 0 || sites.length === 0) {
      console.error('Er zijn geen bestaande mensen, werknemers of sites om de seeder uit te voeren.');
      return;
    }

    const ordersData = people.map(person => ({
      price: (Math.random() * 100).toFixed(2), // Willekeurige prijs
      payed: Math.random() < 0.5,
      completed: Math.random() < 0.5,
      order_placed_date: new Date(),
      order_handeled_date: new Date(),
      payment_type: Math.random() < 0.5 ? 'cash' : 'payconic',
      people: person,
      employeesCreatedOrder: employees[Math.floor(Math.random() * employees.length)],
      site: sites[Math.floor(Math.random() * sites.length)],
      employeesHandeledOrder: employees[Math.floor(Math.random() * employees.length)],
    }));

    await connection
      .createQueryBuilder()
      .insert()
      .into(Orders)
      .values(ordersData)
      .execute();
  }
}
