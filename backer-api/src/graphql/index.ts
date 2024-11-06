import { personSchema } from './shemas/personShema';
import { stitchSchemas } from '@graphql-tools/stitch';
import { personResolvers } from './resolvers/personResolvers';


// Combine schemas and resolvers
export const schema = stitchSchemas({
    subschemas: [personSchema],
    resolvers: [personResolvers],
});