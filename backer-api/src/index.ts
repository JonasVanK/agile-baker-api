import app from "./app"
import AppDataSource from "./ormconfig"
const port = process.env.PORT || 3000;

AppDataSource.initialize().then(async () => {
    app.listen(port,() => console.log("Running a GraphQL API server at http://localhost:"+port+"/graphql"));
})

