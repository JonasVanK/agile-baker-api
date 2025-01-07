import { DefaultOrderInput, DefaultOrderUpdate, ID, WeekDay } from "../../types";
import { CheckDayOfWeek, CheckNumericField } from "../../utils/validator";
import { defaultOrderAccess } from "../../services/dependencyInjectionService"
import { databaseErrorResolver } from "../../utils/errorGenerator";

export const defaultOrderResolvers = {
  Query: {
    getDefaultOrdersBySite: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(
            `Failed to fetch default orders, ${id} is an invalid id`
          );
        }

        const result = await defaultOrderAccess.defaultOrdersBySite(id);

        if (result?.length === 0) {
          throw new Error(
            "Failed to fetch default orders, no default orders to fetch"
          );
        }

        return result;
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch default orders, unexpected error occurred')
      }
    },
    getDefaultOrdersByDayOfWeek: async (
      _parent: unknown,
      { day_of_week }: { day_of_week: WeekDay }
    ) => {
      try {
        try {
          CheckDayOfWeek(day_of_week.toString());
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(`Failed to fetch default orders, ${err.message}`);
          }
        }

        const result = await defaultOrderAccess.defaultOrdersByDayOfWeek(day_of_week);
        if (result?.length === 0) {
          throw new Error(
            "Failed to fetch default orders, no default orders to fetch"
          );
        }

        return result;
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch default orders, unexpected error occurred')
      }
    },
    getDefaultOrder: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(
            `Failed to fetch default order, ${id} is an invalid id`
          );
        }

        const result = await defaultOrderAccess.defaultOrderById(id);
        if (!result) {
          throw new Error(
            `Failed to fetch default order, no default order with id ${id} exists`
          );
        }

        return result;
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch default order, unexpected error occurred')
      }
    },
  },
  Mutation: {
    createDefaultOrder: async (_parent: unknown, {defaultOrder}: {defaultOrder: DefaultOrderInput}) => {
      try {
        CheckDayOfWeek(defaultOrder.day_of_week.toString())
        defaultOrder.products.forEach(e => {
          if (CheckNumericField(e.amount, false, false, false).length > 0)
            throw new Error("Failed to create default order, amount has to be a positive number")
        })
        const result = await defaultOrderAccess.createDefaultOrder(defaultOrder)
        return result
      }
      catch (err) {
        databaseErrorResolver(err, 'Failed to create default order, unexpected error occurred')
      }
    },
    updateDefaultOrder: async (_parent: unknown, {defaultOrder}: {defaultOrder: DefaultOrderUpdate}) => {
      try {
        defaultOrder.products.forEach(e => {
          if (CheckNumericField(e.amount, false, false, false).length > 0)
            throw new Error("Failed to update default order, amount has to be a positive number")
        })
        const result = await defaultOrderAccess.updateDefaultOrder(defaultOrder)
        return result
      }
      catch (err) {
        databaseErrorResolver(err, 'Failed to update default order, unexpected error occurred')
      }
    }
  }
};
