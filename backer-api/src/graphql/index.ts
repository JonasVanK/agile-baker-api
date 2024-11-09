import { stitchSchemas } from '@graphql-tools/stitch';
import { personShema } from './shemas/personShema';
import { personResolvers } from './resolvers/personResolvers';
import { productShema } from './shemas/productShema';
import { productResolvers } from './resolvers/productResolvers';
import { employeeShema } from './shemas/employeeSchema'
import { employeeResolvers } from './resolvers/employeeResolvers';

// Combine schemas and resolvers
export const schema = stitchSchemas({
    subschemas: [personShema, productShema, employeeShema],
    resolvers: [personResolvers, productResolvers, employeeResolvers],
});