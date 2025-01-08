import { buildSchema } from "graphql";

export const defaultOrderShema = buildSchema(`
    """
    Een Product representeert een product dat deel uitmaakt van een bestelling, inclusief details zoals naam, prijs, en hoeveelheid.
    """
    type Product {
        """
        De unieke ID van het product.
        """
        id: ID!
        
        """
        De naam van het product.
        """
        product_name: String!
        
        """
        De prijs van het product.
        """
        price: Float!
        
        """
        De afbeelding van het product.
        """
        image: String!
        
        """
        De dag van de week waarop het product beschikbaar is.
        """
        day_of_week: String!
        
        """
        De hoeveelheid van het product in de bestelling.
        """
        amount: Int!
    }

    """
    Een DefaultOrder representeert een standaardbestelling met producten die gekoppeld zijn aan een specifieke site en een dag van de week.
    """
    type DefaultOrder {
        """
        De unieke ID van de standaardbestelling.
        """
        id: ID!
        
        """
        Het ID van de site waar de bestelling vandaan komt.
        """
        site_id: ID!
        
        """
        De dag van de week waarop de bestelling gepland is.
        """
        day_of_week: String!
        
        """
        De lijst van producten die deel uitmaken van de standaardbestelling.
        """
        products: [Product!]!
    }

    """
    Queries voor het ophalen van standaardbestellingen.
    """
    type Query {
        """
        Haal een lijst op van standaardbestellingen voor een specifieke site.
        """
        getDefaultOrdersBySite(id: ID!): [DefaultOrder!]!
        
        """
        Haal een lijst op van standaardbestellingen voor een specifieke dag van de week.
        """
        getDefaultOrdersByDayOfWeek(day_of_week: String!): [DefaultOrder!]!
        
        """
        Haal een specifieke standaardbestelling op via ID.
        """
        getDefaultOrder(id: ID!): DefaultOrder
    }

    input defaultOrderProductInput {
        id: ID
        amount: Int
    }
    """
    Input type voor het aanmaken van een nieuwe default order.
    """
    input DefaultOrderInput {
        site_id: ID!
        day_of_week: String!
        products: [defaultOrderProductInput!]!
    }
    """
    Input type voor het updaten van een default order.
    """
    input DefaultOrderUpdate{
        """
        De unieke ID van de defaultOrder.
        """
        id: ID!
        """
        De producten van de defaultOrder.
        """
        products: [defaultOrderProductInput!]!
    }
    """
    Mutations om default orders te beheren.
    """
    type Mutation {
        """
        Maak een nieuwe default order aan met de gegeven input.
        """
        createDefaultOrder(defaultOrder: DefaultOrderInput!): DefaultOrder!
        """
        Update een bestaande default order met de gegeven input.
        """
        updateDefaultOrder(defaultOrder: DefaultOrderUpdate!): DefaultOrder!
    }
`);
