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
    Input type voor het updaten van een product.
    """
    input ProductUpdateInput {
        """
        Id of the product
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
    Mutations om producten aan te maken of te verwijderen.
    """
    type Mutation {
        """
        Maak een nieuw product aan met de gegeven input.
        """
        createProduct(product: ProductInput!): Product!
        updateProduct(product: ProductUpdateInput!): Product!
        deleteProduct(id: ID!): Product
    }
`);
