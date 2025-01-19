import { buildSchema } from 'graphql';

export const orderShema = buildSchema(`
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
    Een Employee is een persoon die betrokken is bij het aanmaken of afhandelen van bestellingen.
    """
    type Employee {
        """
        De ID van de bijbehorende persoon.
        """
        people_id: ID!
        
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
    Een Site is een locatie waar bestellingen worden geplaatst of afgehandeld.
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
    Een Product is een item dat deel uitmaakt van een bestelling.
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
        De URL van de afbeelding van het product.
        """
        image: String!
        
        """
        De dag van de week waarop het product beschikbaar is.
        """
        day_of_week: String!
        
        """
        Het aantal van dit product dat besteld is.
        """
        amount: Int!
    }

    """
    Een Order is een bestelling die door een klant wordt geplaatst.
    """
    type Order {
        """
        De unieke ID van de bestelling.
        """
        id: ID!
        
        """
        De prijs van de bestelling.
        """
        price: Float!
        
        """
        Geeft aan of de bestelling is betaald.
        """
        paid: Boolean!
        
        """
        Geeft aan of de bestelling is voltooid.
        """
        completed: Boolean!
        
        """
        De datum waarop de bestelling werd geplaatst.
        """
        order_placed_date: String!
        
        """
        De datum waarop de bestelling werd geplaatst.
        """
        order_date: String!
        
        """
        De datum waarop de bestelling werd afgehandeld (indien van toepassing).
        """
        order_handled_date: String
        
        """
        Het type betaling voor de bestelling.
        """
        payment_type: String
        
        """
        De persoon die de bestelling heeft geplaatst.
        """
        people: Person
        
        """
        De werknemer die de bestelling heeft aangemaakt.
        """
        employees_created_order: Employee!
        
        """
        De werknemer die de bestelling heeft afgehandeld (indien van toepassing).
        """
        employees_handled_order: Employee
        
        """
        De site waar de bestelling is geplaatst.
        """
        site: Site
        
        """
        De producten die deel uitmaken van de bestelling.
        """
        products: [Product!]!
    }
  
    """
    Queries om bestellingen op te halen.
    """
    type Query {
        """
        Haal een lijst van alle bestellingen op.
        """
        getOrders: [Order]!
        
        """
        Haal een specifieke bestelling op door ID.
        """
        getOrder(id: ID!): Order!
        
        """
        Haal bestellingen op voor een specifieke datum.
        """
        getOrdersByDate(date: String!): [Order]!

        """
        Haal bestellingen op voor een specifieke site.
        """
        getOrdersBySite(id: ID!): [Order]!
    }

    """
    Input type voor het toevoegen van producten aan een bestelling.
    """
    input InputProduct {
        """
        De unieke ID van het product.
        """
        id: ID!
        
        """
        Het aantal van dit product in de bestelling.
        """
        amount: Int!
    }

    """
    Input type voor het aanmaken van een nieuwe bestelling.
    """
    input OrderInput {
        """
        De prijs van de bestelling.
        """
        price: Float!
        
        """
        Geeft aan of de bestelling betaald is.
        """
        paid: Boolean!
        
        """
        Geeft aan of de bestelling is voltooid.
        """
        completed: Boolean!
        
        """
        Het type betaling voor de bestelling.
        """
        payment_type: String
        
        """
        De datum waarop de bestelling werd geplaatst.
        """
        order_date: String!
        
        """
        De achternaam van de klant die de bestelling plaatst.
        """
        last_name: String
        
        """
        De voornaam van de klant die de bestelling plaatst.
        """
        first_name: String
        
        """
        De ID van de site waar de bestelling is geplaatst.
        """
        site_id: ID
        
        """
        De ID van de werknemer die de bestelling heeft aangemaakt.
        """
        employee_id: ID!
        
        """
        De producten die deel uitmaken van de bestelling.
        """
        products: [InputProduct!]!
    }
    input OrderCompletedUpdate{
        """
        De unieke ID van het product.
        """
        id: ID!
        """
        Het type betaling voor de bestelling.
        """
        payment_type: String
        """
        De ID van de werknemer die de bestelling heeft afgehandeld.
        """
        employee_id: ID!
    }

    """
    Mutations om bestellingen aan te maken.
    """
    type Mutation {
        """
        Maak een nieuwe bestelling aan met de gegeven input.
        """
        createOrder(order: OrderInput!): Order
        """
        Make all orders for a week from default orders
        """
        createOrdersByDefaultOrders: [Order]!
        """
        Update een bestelling naar completed
        """
        updateOrderCompleted(orderCompletedUpdate: OrderCompletedUpdate) : Order

        """
        Delete een bestelling
        """
        deleteOrder(id: ID!) : Order!

    }
`);
