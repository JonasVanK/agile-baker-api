import { stitchSchemas } from '@graphql-tools/stitch';
import { personShema } from './shemas/personShema';
import { personResolvers } from './resolvers/personResolvers';
import { productShema } from './shemas/productShema';
import { productResolvers } from './resolvers/productResolvers';
import { employeeShema } from './shemas/employeeSchema'
import { employeeResolvers } from './resolvers/employeeResolvers';
import { siteShema } from './shemas/siteShema'
import { siteResolvers } from './resolvers/siteResolvers';
import { defaultOrderShema } from './shemas/defaultOrderSchema'
import { defaultOrderResolvers } from './resolvers/defaultOrderResolvers';
import { orderShema } from './shemas/orderShema'
import { orderResolvers } from './resolvers/orderResolvers';
import { GraphQLSchema } from 'graphql';




// Combine schemas and resolvers
export const schema : GraphQLSchema = stitchSchemas({
    subschemas: [personShema, productShema, employeeShema, siteShema, defaultOrderShema, orderShema],
    resolvers: [personResolvers, productResolvers, employeeResolvers, siteResolvers, defaultOrderResolvers, orderResolvers],
});