import { buildSchema } from 'graphql';

export const productShema = buildSchema(`
    """
    Een Product representeert een item dat beschikbaar is in het systeem.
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
        De prijs van het product in valuta.
        """
        price: Float!
        
        """
        De URL van de afbeelding van het product.
        """
        image: String!
        
        """
        De dag van de week waarop het product beschikbaar is.
        """
        day_of_week: String!
    }

    """
    Queries om informatie over producten op te halen.
    """
    type Query {
        """
        Haal een lijst van alle producten op.
        """
        getProducts: [Product!]!
        
        """
        Haal een lijst van producten op voor een specifieke dag van de week.
        """
        getProductsByDayOfWeek(day_of_week: String!): [Product!]!
        
        """
        Haal een specifiek product op door ID.
        """
        getProduct(id: ID!): Product!
    }

    """
    Input type voor het aanmaken van een nieuw product.
    """
    input ProductInput {
        """
        De naam van het product.
        """
        product_name: String!
        
        """
        De prijs van het product in valuta.
        """
        price: Float!
        
        """
        De URL van de afbeelding van het product.
        """
        image: String!
        
        """
        De dag van de week waarop het product beschikbaar is.
        """
        day_of_week: String!
    }

    """
    Input type voor het updaten van een bestaand product.
    """
    input UpdateProductInput {
        """
        De unieke ID van het product.
        """
        id: ID!
        
        """
        De nieuwe naam van het product (optioneel).
        """
        product_name: String
        
        """
        De nieuwe prijs van het product (optioneel).
        """
        price: Float
        
        """
        De nieuwe URL van de afbeelding van het product (optioneel).
        """
        image: String
        
        """
        De nieuwe dag van de week waarop het product beschikbaar is (optioneel).
        """
        day_of_week: String
    }

    """
    Mutations om producten te beheren.
    """
    type Mutation {
        """
        Maak een nieuw product aan met de gegeven input.
        """
        createProduct(product: ProductInput!): Product!
        
        """
        Update een bestaand product met de gegeven input.
        """
        updateProduct(product: UpdateProductInput!): Product!
    }
`);
