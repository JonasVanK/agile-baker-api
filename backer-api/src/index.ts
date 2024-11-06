import app from "./app"

const port = process.env.PORT || 3000;

app.listen(port,() => console.log("Running a GraphQL API server at http://localhost:"+port+"/graphql"));