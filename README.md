# Table of content

- [Go to Autentication](#authentication-and-authorization)
- [Go to Queries](#queries)
- [Go to Mutations](#mutation)

# How to run the migrations and seeders

## What is a seeder?

A database seeder is a script used to initialize data in the database. This script populates the tables with dummy data to help test the application with data.

## Running the seeder

To run the seeder, use the command:
 ```json
  npm run seed
 ```
This command will execute the seeder script seed.ts and run all the seeder functions that insert the data.

## What are migrations?

Migrations allow you to make controlled changes to the database schema, using TypeORM you can generate and execute migrations to ensure the database schema remains consistent with the code.

## using the Migrations

### Generate a Migration
Generate a new migration based on changes in your entities:
```json
npm run migration:generate src/database/migrations/<migration-name>
```
Replace <migration-name> with the name of the migration. This will create a migration file with the specified name.

### Run Migrations
Execute all pending migrations to update the database schema:
```json
npm run migration:run
```
## Revert Migrations
Revert the most recently applied migration:
```json
npm run migration:revert 
```

# Authentication and authorization

## Authentication

For authentication JWT is being used.

### what is JWT

JWT (JSON Web Token) is a compact, URL-safe token format used for authentication and authorization in web applications.

### JWT structure

A JWT consists of three parts:

  - Header: Type (JWT) and signing algorithm.
  - Payload: Claims, in this case the user data .
  - Signature: Verifies token integrity.

### Example usage

Generate a Token
```js
function generateAccessToken(user: User, isRefresh: boolean) {
    if (isRefresh) {
        return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET as string, { expiresIn: '7d'})
    }
    return jwt.sign(user, process.env.TOKEN_SECRET as string, { expiresIn: '900s'})
}
```
Verifying a Token (Middelware)
```js
function authenticateToken(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    
    if (token == null || token.length === 0) {
        res.sendStatus(401)
        return
    }
    jwt.verify(token, process.env.TOKEN_SECRET as string, (err: VerifyErrors | null, user: JwtPayload | string | undefined) => {
        if (err) return res.sendStatus(403)
        req.body = user
        next()
    })
}
```
## Body Content for `/login` Request
### Required fields
- username
- password

**username** is the first_name + . + last_name

### Example Body

```json
{
    "username": "Jane.Van Steenberge",
    "password": "Azerty123"
}
```
### Response
```json
{
    "accessToken": "HierDanEenAccesToken"
}
```

## Body Content for `/logout` Request
### Required fields
No body content is required for this endpoint.

### Response
```json
{
    "message": "logged out"
}
```
# Documentation of the GraphQL endpoints

## What is GraphQL?

GraphQL is a query language for APIs that provides a flexible and efficient approach to retrieving data from a server. Instead of relying on multiple REST endpoints for different data needs, GraphQL allows clients to request only the exact data they need with a single query. 

## How GraphQL Works

### Schema Definition
At the core of GraphQL is a **schema** that defines the types of data and the relationships between them. The schema specifies the available **queries**, **mutations** (for data changes), and **subscriptions** (for real-time updates).

### Client Queries
Clients can write **precise queries** specifying what data they want and in what shape. This allows them to combine multiple data fetches into one request, optimizing data retrieval and reducing network overhead.

### Single Endpoint
GraphQL operates through a **single API endpoint**, which interprets incoming queries and executes the necessary logic to fetch data from multiple sources like databases or other APIs.

### Type System and Validation
The built-in **type system** ensures that queries are validated against the schema, catching errors early and helping to ensure consistent and reliable data communication.

## Example of a fetch request

```json
fetch("/graphql", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer hier_dan_jouw_token"
  },
  body: JSON.stringify({ query: "{ getPeople { id first_name last_name } }" }),
})
  .then(r => r.json())
  .then(data => console.log("data returned:", data))
```
# Queries
## Body Content for `getPeople` Request

`getPeople` is the "endpoint" for getting data from al the users


### Possible fields
- id
- first_name
- last_name

### Example Body

```json
{
  "query": "query { getPeople { id first_name last_name } }"
}
```
## Body Content for `getProducts` Request

`getProducts` is the "endpoint" for getting data from al the Products


### Possible fields
- id
- product_name
- price
- image
- day_of_week

### Example Body

```json
{
  "query": "{ getProducts { id product_name price image day_of_week } }"
}
```
## Body Content for `getProductsByDayOfWeek` Request

`getProductsByDayOfWeek` is the "endpoint" for getting data from al the Products of the given day of week


### Possible fields
- id
- product_name
- price
- image
- day_of_week

### Example Body

```json
{
  "query": "{ getProductsByDayOfWeek(day_of_week: \"monday\") { id product_name price image day_of_week } }"
}
```
## Body Content for `getProduct` Request

`getProduct` is the "endpoint" for getting data from the Product of the given id


### Possible fields
- id
- product_name
- price
- image
- day_of_week

### Example Body

```json
{
  "query": "{ getProduct(id: 1) { id product_name price image day_of_week } }"
}
```
## Body Content for `getEmployees` Request

`getEmployees` is the "endpoint" for getting data from al the Employees


### Possible fields
- id
- first_name
- last_name
- difficulty
- active
- image

### Example Body

```json
{
    "query": "{ getEmployees { id, first_name, last_name, difficulty, active, image } }"
}
```
## Body Content for `getActiveEmployees` Request

`getActiveEmployees` is the "endpoint" for getting data from al active Employees


### Possible fields
- id
- first_name
- last_name
- difficulty
- active
- image

### Example Body

```json
{
    "query": "{ getActiveEmployees { id, first_name, last_name, difficulty, active, image } }"
}
```
## Body Content for `getEmployee` Request

`getEmployee` is the "endpoint" for getting data from an Employee


### Possible fields
- id
- first_name
- last_name
- difficulty
- active
- image

### Example Body

```json
{
    "query": "{ getEmployee(id: 1) { id, first_name, last_name, difficulty, active, image } }"
}
```
## Body Content for `getSites` Request

`getSites` is the "endpoint" for getting data from al the Sites


### Possible fields
- id
- name

### Example Body

```json
{
  "query": "{ getSites { id name } }"
}
```
## Body Content for `getSite` Request

`getSite` is the "endpoint" for getting data from the Site of the given id


### Possible fields
- id
- name

### Example Body

```json
{
    "query": "{ getSite(id: 1) { id, name } }"
}
```
## Body Content for `getDefaultOrdersBySite` Request

`getDefaultOrdersBySite` is the "endpoint" for getting the default orders of a site


### Possible fields
- id
- site_id
- day_of_week
- products
  - id
  - product_name
  - price
  - image
  - day_of_week
  - amount

### Example Body

```json
{
    "query": "{ getDefaultOrdersBySite(id: 1) { id, products { id, product_name } } }"
}
```
## Body Content for `getDefaultOrdersByDayOfWeek` Request

`getDefaultOrdersByDayOfWeek` is the "endpoint" for getting the default orders of a day of the week


### Possible fields
- id
- site_id
- day_of_week
- products
  - id
  - product_name
  - price
  - image
  - day_of_week
  - amount

### Example Body

```json
{
    "query": "{ getDefaultOrdersByDayOfWeek(day_of_week: 'monday') { id, products { id, product_name } } }"
}
```
## Body Content for `getDefaultOrder` Request

`getDefaultOrder` is the "endpoint" for getting the default order with a certain id


### Possible fields
- id
- site_id
- day_of_week
- products
  - id
  - product_name
  - price
  - image
  - day_of_week
  - amount

### Example Body

```json
{
    "query": "{ getDefaultOrder(id: 1) { id, products { id, product_name } } }"
}
```
## Body Content for `getOrders` Request

`getOrders` is the "endpoint" for getting al the data from al the orders


### Possible fields
- id 
- price 
- payed 
- completed 
- order_placed_date 
- order_date
- order_handeled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handeled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body

```json
{
  "query": "{ getOrders { id price payed completed order_placed_date order_date order_handeled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handeled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```
## Body Content for `getOrderByDate` Request

`getOrderByDate` is the "endpoint" for getting al the data from al the orders with given date


### Possible fields
- id 
- price 
- payed 
- completed 
- order_placed_date 
- order_date
- order_handeled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handeled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body

```json
{
  "query": "{ getOrdersByDate (date: \"2024-11-02\"){ id price payed completed order_placed_date order_date order_handeled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handeled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```
## Body Content for `getOrder` Request

`getOrder` is the "endpoint" for getting al the data from the order with given id


### Possible fields
- id 
- price 
- payed 
- completed 
- order_placed_date 
- order_date
- order_handeled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handeled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body

```json
{
  "query": "{ getOrder (id: 1) { id price payed completed order_placed_date order_date order_handeled_date payment_type people { id first_name last_name } employees_created_order { people_id is_admin image active difficulty } employees_handeled_order { people_id is_admin image active difficulty } site { id name } products { id product_name price image day_of_week amount} } }"
}
```
# Mutation 
## Body Content for `createProduct` Mutation

`createProduct` is the endpoint for adding a new product to the system.

### Required Input Fields
- product_name 
- price 
- image 
- day_of_week 

### Possible outputfields
- id
- product_name 
- price 
- image 
- day_of_week 

### Example Body 

```json
{
  "query": "mutation { createProduct(product: { product_name: \"Brood\", price: 3.5, image: \"brood.jpg\", day_of_week: \"monday\" }) { id product_name price image day_of_week } }"
}
```

## Body Content for `createSite` Mutation

`createSite` is the endpoint for adding a new site to the system.

### Required Input Fields
- name 

### Possible outputfields
- id
- name

### Example Body 

```json
{
  "query": "mutation { createSite(site: {name: \"My New azertgSite\"}) { id name } }"
}
```

## Body Content for `deleteSite` Mutation

`deleteSite` is the endpoint for deleting a site from the system.

### Required Input Fields
- id 

### Possible outputfields
- id
- name

### Example Body 

```json
{
  "query": "mutation { deleteSite(id: \"1\") { id name }}"
}
```

## Body Content for `createEmployee` Mutation

`createEmployee` is the endpoint for adding a new employee to the system.

### Required Input Fields
- first_name
- last_name
- password
- is_admin
- image
- active
- difficulty

### Possible outputfields
- id
- first_name
- last_name
- is_admin
- image
- active
- difficulty

### Example Body 

```json
{
  "query": "mutation { createEmployee(employee: { first_name: \"o\", last_name: \"o\", password: \"password123\", is_admin: true,     image: \"https://example.com/image.jpg\", active: true, difficulty: false }) { id first_name last_name is_admin image active difficulty } }"
}
```

## Body Content for `createOrder` Mutation

`createOrder` is the endpoint for adding a new order to the system.

### Required Input Fields
- price
- payed
- completed
- payment_type
- order_date
- people_id
- site_id
- employee_id
- products
  - id
  - amount

### Possible outputfields
- id 
- price 
- payed 
- completed 
- order_placed_date 
- order_date
- order_handeled_date 
- payment_type 
- people  
  - id 
  - first_name 
  - last_name 
- employees_created_order 
  - people_id 
  - is_admin image 
  - active difficulty 
- employees_handeled_order 
  - people_id 
  - is_admin 
  - image 
  - active 
  - difficulty  
- site 
  - id 
  - name  
 products 
  - id 
  - product_name 
  - price 
  - image 
  - day_of_week 
  - amount

### Example Body 

```json
{
  "query": "mutation { createOrder(order: { price: 150.5, payed: true, completed: false, payment_type: \"cash\", order_date: \"2024-11-21\", people_id: \"1\", employee_id: \"3\", products: [ { id: \"10\", amount: 2 }, { id: \"20\", amount: 1 } ] }) { id price payed completed order_date payment_type people { id first_name last_name } site { id name } products { id amount product_name } } }"
}
```