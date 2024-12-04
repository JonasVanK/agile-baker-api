import { Repository } from "typeorm";
import { people } from "../entities/peopleEntity";
import { People, PeopleInput } from "../types";
import { PersonAccessInterface } from "./interfaces";
export class PersonAccessImplementation implements PersonAccessInterface {
  private personRepository: Repository<people>;
  constructor(personRepository: Repository<people>) {
    this.personRepository = personRepository;
  }
  createPerson = async (person: PeopleInput): Promise<People | null> => {
    const createdPerson = this.personRepository.create({
      first_name: person.firstName,
      last_name: person.lastName,
    });
    await this.personRepository.save(createdPerson);
    return createdPerson;
  };
  personByFirstLastName = async (
    firstName: string,
    lastName: string
  ): Promise<people | null> => {
    const person = await this.personRepository.findOne({
      where: { first_name: firstName, last_name: lastName },
    });
    return person;
  };
  people = async (): Promise<People[] | undefined> => {
    return await this.personRepository.find()
  }
}
