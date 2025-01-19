import { buildSchema } from 'graphql';

export const employeeShema = buildSchema(`
    """
    Een Employee representeert een werknemer met informatie over hun naam, rol, en status.
    """
    type Employee {
        """
        De unieke ID van de werknemer.
        """
        id: ID!
        
        """
        De voornaam van de werknemer.
        """
        first_name: String!
        
        """
        De achternaam van de werknemer.
        """
        last_name: String!
        
        """
        Geeft aan of de werknemer een administrator is.
        """
        is_admin: Boolean!
        
        """
        De afbeelding van de werknemer.
        """
        image: String!
        
        """
        Geeft aan of de werknemer actief is.
        """
        active: Boolean!
        
        """
        Geeft de moeilijkheidsgraad aan die aan de werknemer is toegewezen.
        """
        difficulty: Boolean!
    }

    """
    Queries voor het ophalen van werknemersinformatie.
    """
    type Query {
        """
        Haal een lijst op van alle werknemers.
        """
        getEmployees: [Employee!]!
        
        """
        Haal een lijst op van alle actieve werknemers.
        """
        getActiveEmployees: [Employee!]!
        
        """
        Haal een specifieke werknemer op via ID.
        """
        getEmployee(id: ID!): Employee!
    }

    """
    Input type voor het aanmaken van een nieuwe werknemer.
    """
    input EmployeeInput {
        """
        De voornaam van de werknemer.
        """
        first_name: String!
        
        """
        De achternaam van de werknemer.
        """
        last_name: String!
        
        """
        Het wachtwoord van de werknemer.
        """
        password: String!
        
        """
        Geeft aan of de werknemer een administrator is.
        """
        is_admin: Boolean!
        
        """
        De afbeelding van de werknemer.
        """
        image: String!
        
        """
        Geeft aan of de werknemer actief is.
        """
        active: Boolean!
        
        """
        Geeft de moeilijkheidsgraad aan die aan de werknemer is toegewezen.
        """
        difficulty: Boolean!
    }
    """
    Input type voor het updaten van een bestaande werknemer.
    """
    input UpdateEmployee{
        """
        De unieke ID van de werknemer.
        """
        id: ID!
        """
        Geeft aan of de werknemer actief is.
        """
        active: Boolean
        
        """
        Geeft de moeilijkheidsgraad aan die aan de werknemer is toegewezen.
        """
        difficulty: Boolean
    }

    """
    Mutations om werknemers te beheren.
    """
    type Mutation {
        """
        Maak een nieuwe werknemer aan met de gegeven input.
        """
        createEmployee(employee: EmployeeInput!): Employee!
        """
        Verwijder een bestaande employee met een id.
        """
        deleteEmployee(id: ID!): Employee!
        """
        update de active en difficulty van een employee
        """
        updateEmployee(employee: UpdateEmployee): Employee!
    }
`);
