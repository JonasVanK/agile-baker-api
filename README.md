# Table of content

- [Go to Autentication](#authentication-and-authorization)
- [Go to Queries](./documentation/queries.md)
- [Go to Mutations](./documentation/mutations.md)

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
# File upload in the endpoint `/upload`
## Headers for the endpoint
Content-Type: multipart/form-data

## Body form-data
The key is of the file field needs to be named 'file'

## Return body
```json
{
    "message": "File uploaded succesfully.",
    "fileName": "20250118T223102349Z.png"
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


