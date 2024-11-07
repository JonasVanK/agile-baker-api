import { stitchSchemas } from '@graphql-tools/stitch';
import { personShema } from './shemas/personShema';
import { personResolvers } from './resolvers/personResolvers';
import { productShema } from './shemas/productShema';
import { productResolvers } from './resolvers/productResolvers';

// Combine schemas and resolvers
export const schema = stitchSchemas({
    subschemas: [personShema, productShema],
    resolvers: [personResolvers, productResolvers],
});