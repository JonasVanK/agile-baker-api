import { ID, WeekDay } from "../../types";
import { CheckDayOfWeek, CheckNumericField } from "../../utils/validator";
import { defaultOrderAccess } from "../../services/dependencyInjectionService"

export const defaultOrderResolvers = {
  Query: {
    getDefaultOrdersBySite: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(
            `Failed to fetch default orders, ${id} is an invalid id`
          );
        }

        const result = await defaultOrderAccess.DefaultOrdersBySite(id);

        if (result?.length === 0) {
          throw new Error(
            "Failed to fetch default orders, no default orders to fetch"
          );
        }

        return result;
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error(
          "Failed to fetch default orders, unexpected error occurred"
        );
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

        const result = await defaultOrderAccess.DefaultOrdersByDayOfWeek(day_of_week);
        if (result?.length === 0) {
          throw new Error(
            "Failed to fetch default orders, no default orders to fetch"
          );
        }

        return result;
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error(
          "Failed to fetch default orders, unexpected error occurred"
        );
      }
    },
    getDefaultOrder: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(
            `Failed to fetch default order, ${id} is an invalid id`
          );
        }

        const result = await defaultOrderAccess.DefaultOrdersBySite(id);
        if (!result) {
          throw new Error(
            `Failed to fetch default order, no default order with id ${id} exists`
          );
        }

        return result;
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error(
          "Failed to fetch default order, unexpected error occurred"
        );
      }
    },
  },
};
