import { stitchSchemas } from '@graphql-tools/stitch';
import { personShema } from './shemas/personShema';
import { personResolvers } from './resolvers/personResolvers';
import { productShema } from './shemas/productShema';
import { productResolvers } from './resolvers/productResolvers';
import { employeeShema } from './shemas/employeeSchema'
import { employeeResolvers } from './resolvers/employeeResolvers';
import { sitesShema } from './shemas/sitesShema'
import { siteResolvers } from './resolvers/siteResolvers';

// Combine schemas and resolvers
export const schema = stitchSchemas({
    subschemas: [personShema, productShema, employeeShema,sitesShema],
    resolvers: [personResolvers, productResolvers, employeeResolvers,siteResolvers],
});