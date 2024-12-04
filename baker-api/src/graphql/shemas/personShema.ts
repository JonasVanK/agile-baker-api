import { buildSchema } from 'graphql';

export const personShema = buildSchema(`
    """
    Een Person representeert een individu met een voornaam, achternaam, en een unieke ID.
    """
    type Person {
        """
        De unieke ID van de persoon.
        """
        id: ID!
        
        """
        De voornaam van de persoon.
        """
        first_name: String!
        
        """
        De achternaam van de persoon.
        """
        last_name: String!
    }

    """
    Queries om informatie over personen op te halen.
    """
    type Query {
        """
        Haal een lijst van alle personen op.
        """
        getPeople: [Person!]
    }
`);
