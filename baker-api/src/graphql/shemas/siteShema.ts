import { buildSchema } from 'graphql';

export const siteShema = buildSchema(`
    """
    Een Site representeert een fysieke of virtuele locatie.
    """
    type Site {
        """
        De unieke ID van de site.
        """
        id: ID!
        
        """
        De naam van de site.
        """
        name: String!
    }

    """
    Queries om informatie over sites op te halen.
    """
    type Query {
        """
        Haal een lijst van alle sites op.
        """
        getSites: [Site!]!
        
        """
        Haal een specifieke site op door de ID.
        """
        getSite(id: ID!): Site!
    }
    
    """
    Input type voor het aanmaken van een nieuwe site.
    """
    input SiteInput {
        """
        De naam van de nieuwe site.
        """
        name: String!
    }

    """
    Input type voor het bijwerken van een site.
    """
    input UpdateSiteInput {
        """
        De unieke ID van de site.
        """
        id: ID!

        """
        De nieuwe naam van de site.
        """
        name: String!
    }   
    
    """
    Mutations om sites aan te maken of te verwijderen.
    """
    type Mutation {
        """
        Maak een nieuwe site aan met de gegeven input.
        """
        createSite(site: SiteInput!): Site!
        
        """
        Verwijder een site door ID.
        """
        deleteSite(id: ID!): Site!

        """
        Werk de naam van een bestaande site bij.
        """
        updateSite(id: ID!, name: String!): Site!
    }
`);
