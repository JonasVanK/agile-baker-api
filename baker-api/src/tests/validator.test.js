import {
  CheckDateTime,
  CheckDayOfWeek,
  CheckNumericField,
  CheckStringField,
  CheckPasswordIsSafe,
  CheckPaymentType,
  ValidateLogin,
  ValidateHashedPassword,
  UserIsAdmin,
  ValidateEmployeeInput,
  ValidateOrderInput,
  ValidateProductInput,
  ValidateProductUpdate,
} from "../utils/validator";
import { hashPassword } from "../utils/hashPassword";
import { describe } from "node:test";
jest.mock("../utils/hashPassword", () => ({
  hashPassword: jest.fn(),
}));

describe("validator utils class", () => {
  let res;
  beforeEach(() => {
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      cookie: jest.fn(),
    };
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  // numeric fields
  describe("numeric fields", () => {
    it("should return an empty string array when there are no errors when calling CheckNumericField with no extra arguments", () => {
      const errors = CheckNumericField(12);
      expect(errors).toHaveLength(0);
    });

    it("should return an array with a can't be null value in it when calling CheckNumericField with an undefined value with no extra arguments", () => {
      const errors = CheckNumericField(undefined);
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be null");
    });

    it("should return an array with a can't be a string value in it when calling CheckNumericField with a string value with no extra arguments", () => {
      const errors = CheckNumericField("string");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be a string");
    });

    it("should return an array with a can't be a float value in it when calling CheckNumericField with a float with no extra arguments", () => {
      const errors = CheckNumericField(1.2);
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be a float");
    });

    it("should return an array with a can't be negative value in it when calling CheckNumericField with a negative value with no extra arguments", () => {
      const errors = CheckNumericField(-1);
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be negative");
    });

    it("should return an array with a can't be zero value in it when calling CheckNumericField with a 0 value with no extra arguments", () => {
      const errors = CheckNumericField(0);
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be zero");
    });
  });

  describe("string fields", () => {
    it("should return an empty string array when there are no errors when calling CheckStringField with no extra arguments", () => {
      const errors = CheckStringField("string");
      expect(errors).toHaveLength(0);
    });

    it("should return an array with a can't be null value in it when calling CheckStringField with an undefined value with no extra arguments", () => {
      const errors = CheckStringField(undefined);
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be null");
    });

    it("should return an array with a can't be longer then value in it when calling CheckStringField with a string that is longer then 64 characters with no extra arguments", () => {
      const errors = CheckStringField(
        "qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"
      );
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be longer then 64");
    });

    it("should return an array with a can't be shorter then value in it when calling CheckStringField with a string that is shorter then 3 characters with no extra arguments", () => {
      const errors = CheckStringField("qq");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be shorter then 3");
    });

    it("should return an array with a has to have a dot value in it when calling CheckStringField with a string that has no dot with includesDot set to true", () => {
      const errors = CheckStringField(
        "halloikbenJonas",
        undefined,
        undefined,
        true
      );
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input has to have a dot");
    });
  });

  describe("day of week", () => {
    it("should return an empty string array when there are no errors when calling CheckDayOfWeek with no extra arguments", () => {
      const dayOfWeeks = [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ];
      dayOfWeeks.forEach((x) => {
        const errors = CheckDayOfWeek(x, "test");
        expect(errors).toHaveLength(0);
      });
    });

    it("should throw a failed to fetch set day of week error when calling CheckDayOfWeek with an undefined value with no extra arguments", () => {
      expect(() => CheckDayOfWeek(undefined)).toThrow(
        "null is an invalid day_of_week"
      );
    });
    it("should throw a invalid payment type error when calling CheckPaymentType with an invalid payment_type", () => {
      expect(() => CheckPaymentType(true, "natura", ['cash','payconiq'])).toThrow(
        "natura is an invalid payment type"
      );
    });
    it("should throw a failed to fetch invalid day of week error when calling CheckDayOfWeek with a random value with no extra arguments", () => {
      expect(() => CheckDayOfWeek("test")).toThrow(
        "test is an invalid day_of_week"
      );
    });
  });

  describe("date time", () => {
    it("should return an empty string array when there are no errors when calling CheckDateTime with no extra arguments", () => {
      const errors = CheckDateTime("2024-12-01");
      expect(errors).toHaveLength(0);
    });

    it("should throw a failed to fetch invalid date format error when calling CheckDateTime with undefined and with no extra arguments", () => {
      expect(() =>
        CheckDateTime(undefined, undefined, undefined, undefined)
      ).toThrow(`invalid date format`);
    });

    it("should throw a failed to fetch x is not a valid date format error when calling CheckDateTime with a random value and with no extra arguments", () => {
      expect(() =>
        CheckDateTime("random", undefined, undefined, undefined)
      ).toThrow(`random is not a valid date format`);
    });

    it("should throw a failed to fetch date has to be in the future error when calling CheckDateTime with a date in the past and with canBeInThePast = false", () => {
      let date = new Date();
      const [year, month, day] = date.toISOString().split("T")[0].split("-");
      date = new Date(Date.UTC(+year, +month - 1, +day));
      date.setDate(date.getDate() - 2);
      expect(() =>
        CheckDateTime(
          date.toISOString().split("T")[0],
          false,
          undefined,
          undefined,
        )
      ).toThrow(`date has to be in the future`);
    });

    it("should throw a failed to fetch date can not be today error when calling CheckDateTime with today and with canBeToday = false", () => {
      let date = new Date();
      const [year, month, day] = date.toISOString().split("T")[0].split("-");
      date = new Date(Date.UTC(+year, +month - 1, +day));
      expect(() =>
        CheckDateTime(date.toISOString().split("T")[0], false, false, undefined)
      ).toThrow(`date can't be today`);
    });

    it("should throw a failed to fetch date can't be more then x months in the future error when calling CheckDateTime with a date x months in the future and with monthsInTheFuture = x", () => {
      let date = new Date();
      date.setDate(date.getDate() + 45);
      expect(() =>
        CheckDateTime(
          date.toISOString().split("T")[0],
          false,
          undefined,
          1,
          "test",
          false
        )
      ).toThrow(
        `date can't be more then 1 months in the future`
      );
    });
  });

  describe("password is safe", () => {
    it("should return an empty string array when there are no errors when calling CheckPasswordIsSafe with no extra arguments", () => {
      const errors = CheckPasswordIsSafe("J0nas!2003");
      expect(errors).toHaveLength(0);
    });

    it("should return an array with a can't be null value in it when calling CheckPasswordIsSafe with an undefined value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe(undefined);
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe("Input can't be null");
    });

    it("should return an array with a has to have a min length of x value in it when calling CheckPasswordIsSafe with a shorter then x password length value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe("Aw2!");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe(
        "Password has to have a min length of 8 characters"
      );
    });

    it("should return an array with a has to have a max length of x value in it when calling CheckPasswordIsSafe with a longer then x password length value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe(
        "Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!Aw2!"
      );
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe(
        "Password has to have a max length of 64 characters"
      );
    });

    it("should return an array with a has to have at least one lowercase character value in it when calling CheckPasswordIsSafe with a password without lowercase characters value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe("AAAAAAAAAAA!2");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe(
        "Password has to have at least one lowercase character"
      );
    });

    it("should return an array with a has to have at least one uppercase character value in it when calling CheckPasswordIsSafe with a password without uppercase characters value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe("aaaaaaaaaaaa!2");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe(
        "Password has to have at least one uppercase character"
      );
    });

    it("should return an array with a has to have at least one number character value in it when calling CheckPasswordIsSafe with a password without number characters value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe("aaaaaaaaaaaa!A");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe(
        "Password has to have at least one number character"
      );
    });

    it("should return an array with a has to have at least one special character value in it when calling CheckPasswordIsSafe with a password without special characters value with no extra arguments", () => {
      const errors = CheckPasswordIsSafe("aaaaaaaaaaaa2A");
      expect(errors).toHaveLength(1);
      expect(errors[0]).toBe(
        "Password has to have at least one special character"
      );
    });
  });

  describe("login", () => {
    it("should return true when username and password are valid values", () => {
      const { username, password } = {
        username: "john.doe",
        password: "Azerty123!",
      };
      const result = ValidateLogin(username, password, res);
      expect(result).toBe(true);
    });

    it("should call status 400 when the username is longer then 100 characters or shorter then 3", () => {
      let { username, password } = {
        username:
          "jahkwgdajwhgdajkwdghajwkdghawkjdhgawdjkhgawdjkhgawdjkhgawdkjhagwdkjhagwdkjahwgdajkwhgdajkwhdgakjhwdgakwjhdgawjkhdgajkwhgdajkwhgdajkwhgdajkhwgdajkwhgdajhgwdkjawhgdjahgwd",
        password: "Azerty123!",
      };
      ValidateLogin(username, password, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: [
          {
            message:
              "Failed to login, invalid username format username cannot exceed 100 characters or be shorter then 3",
          },
        ],
      });
      username = "w";
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: [
          {
            message:
              "Failed to login, invalid username format username cannot exceed 100 characters or be shorter then 3",
          },
        ],
      });
    });

    it("should call status 400 when the username does not contain a dot", () => {
      let { username, password } = { username: "adad", password: "Azerty123!" };
      ValidateLogin(username, password, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: [
          {
            message:
              "Failed to login, invalid username format use first_name.last_name",
          },
        ],
      });
    });

    it("should call status 400 when the password is not given", () => {
      let { username, password } = { username: "ad.ad", password: undefined };
      ValidateLogin(username, password, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: [{ message: "Failed to login, no password given" }],
      });
    });

    it("should call status 400 when the first or last name is not given", () => {
      let { username, password } = { username: ".ad", password: "Azerty123!" };
      ValidateLogin(username, password, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: [
          {
            message:
              "Failed to login, invalid username format first and last name are required",
          },
        ],
      });
      username = "ad.";
      ValidateLogin(username, password, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: [
          {
            message:
              "Failed to login, invalid username format first and last name are required",
          },
        ],
      });
    });
  });

  describe("validate hashed password", () => {
    it("should return true for valid credentials", () => {
      const mockUser = {
        people_id: 123,
        person: { first_name: "John" },
        password: "hashedPassword",
      };
      const mockPassword = "correctPassword";
      hashPassword.mockReturnValue("hashedPassword");
      const result = ValidateHashedPassword(mockPassword, mockUser, res);

      expect(hashPassword).toHaveBeenCalledWith(mockPassword, "123_John");
      expect(result).toBe(true);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });

    it("should return false and send error response for invalid credentials", () => {
      const mockUser = {
        people_id: 123,
        person: { first_name: "John" },
        password: "wrongHashedPassword",
      };
      const mockPassword = "incorrectPassword";
      hashPassword.mockReturnValue("hashedPassword");
      const result = ValidateHashedPassword(mockPassword, mockUser, res);
      expect(hashPassword).toHaveBeenCalledWith(mockPassword, "123_John");
      expect(result).toBe(false);
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        errors: [{ message: "Failed to login, invalid credentials" }],
      });
    });
  });

  describe("user is admin", () => {
    it("should return without calling or throwing anything when user is admin", () => {
      const mockUser = { is_admin: true };
      expect(() => UserIsAdmin(mockUser)).not.toThrow();
    });

    it("should throw an error if the user is not authenticated", () => {
      const user = undefined;

      expect(() => UserIsAdmin(user)).toThrow(
        "user is not authenticated"
      );
    });

    it("should throw an error if the user is not an admin", () => {
      const user = { is_admin: false };

      expect(() => UserIsAdmin(user)).toThrow(
        "admin permissions required"
      );
    });
  });

  describe("employee input", () => {
    it("should throw an error if a required field is missing", () => {
      const employee = {
        first_name: "John",
        last_name: "Doe",
        password: "SecurePass123!",
        image: null,
        is_admin: true,
        active: true,
        difficulty: 5,
      };

      expect(() => ValidateEmployeeInput(employee)).toThrow(
        "Failed to create employee, missing required fields"
      );
    });

    it("should throw an error for invalid first_name", () => {
      const employee = {
        first_name: "Jo",
        last_name: "Doe",
        password: "SecurePass123!",
        image: "image.png",
        is_admin: true,
        active: true,
        difficulty: 5,
      };

      expect(() => ValidateEmployeeInput(employee)).toThrow(
        "Failed to create employee, first name should be a string between 3 and 20 characters"
      );
    });

    it("should throw an error for invalid last_name", () => {
      const employee = {
        first_name: "John",
        last_name: "Do",
        password: "SecurePass123!",
        image: "image.png",
        is_admin: true,
        active: true,
        difficulty: 5,
      };

      expect(() => ValidateEmployeeInput(employee)).toThrow(
        "Failed to create employee, first name should be a string between 3 and 20 characters"
      );
    });

    it("should throw an error for invalid password", () => {
      const employee = {
        first_name: "John",
        last_name: "Doe",
        password: "weak",
        image: "image.png",
        is_admin: true,
        active: true,
        difficulty: 5,
      };

      expect(() => ValidateEmployeeInput(employee)).toThrow(
        "Failed to create employee, password should be between 8 and 64 characters, have a special character, a lowercase character, a uppercase character and a number"
      );
    });

    it("should not throw an error for valid employee input", () => {
      const employee = {
        first_name: "John",
        last_name: "Doe",
        password: "SecurePass123!",
        image: "image.png",
        is_admin: true,
        active: true,
        difficulty: 5,
      };

      expect(() => ValidateEmployeeInput(employee)).not.toThrow();
    });
  });

  describe("order input", () => {
    it("should throw an error if no recipient is provided", () => {
      const order = {
        people_id: null,
        site_id: null,
        order_date: "2024-11-30T12:13:29.948Z",
      };

      expect(() => ValidateOrderInput(order)).toThrow(
        "Failed to create order, no recipient was given set either first_name and last_name or site_id"
      );
    });

    it("should throw an error if both recipients are provided", () => {
      let date = new Date()
      const [year, month, day] = date.toISOString().split("T")[0].split("-");
      date = new Date(Date.UTC(+year, +month - 1, +day));
      date.setDate(date.getDate() + 1)
      const order = {
        first_name: "1",
        last_name: "1",
        site_id: 456,
        order_date: date.toISOString().split("T")[0],
      };

      expect(() => ValidateOrderInput(order)).toThrow(
        "Failed to create order, too many recipients were given set either first_name and last_name or site_id not both");
    });

    it("should not throw an error if only people_id is provided", () => {
      let date = new Date()
      const [year, month, day] = date.toISOString().split("T")[0].split("-");
      date = new Date(Date.UTC(+year, +month - 1, +day));
      date.setDate(date.getDate() + 1)
      const order = {
        first_name: "123",
        last_name: "123",
        site_id: null,
        order_date: date.toISOString().split("T")[0],
      };

      expect(() => ValidateOrderInput(order)).not.toThrow();
    });

    it("should not throw an error if only site_id is provided", () => {
      let date = new Date()
      const [year, month, day] = date.toISOString().split("T")[0].split("-");
      date = new Date(Date.UTC(+year, +month - 1, +day));
      date.setDate(date.getDate() + 1)
      const order = {
        people_id: null,
        site_id: 456,
        order_date: date.toISOString().split("T")[0],
      };

      expect(() => ValidateOrderInput(order)).not.toThrow();
    });
    it("should throw an error if invalid date", () => {
      let date = new Date()
      const [year, month, day] = date.toISOString().split("T")[0].split("-");
      date = new Date(Date.UTC(+year, +month - 1, +day));
      date.setDate(date.getDate() + 1)
      const order = {
        people_id: null,
        site_id: 456,
        order_date: undefined,
      };

      expect(() => ValidateOrderInput(order)).toThrow("Failed to create order, invalid date format");
    });
  });

  describe("product input", () => {
    it("should not throw an error for valid input", () => {
      const product = {
        day_of_week: "monday",
        price: 10.5,
        product_name: "Valid Product",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductInput(product, "create")).not.toThrow();
    });

    it("should throw an error for invalid day_of_week", () => {
      const product = {
        day_of_week: "invalid-day",
        price: 10.5,
        product_name: "Valid Product",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductInput(product, 'create')).toThrow(
        "Failed to create product, invalid-day is an invalid day_of_week"
      );
    });

    it("should throw an error for invalid price", () => {
      const product = {
        day_of_week: "monday",
        price: "not-a-number",
        product_name: "Valid Product",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductInput(product, 'create')).toThrow(
        "Failed to create product, invalid price"
      );
    });

    it("should throw an error for invalid product name", () => {
      const product = {
        day_of_week: "monday",
        price: 10.5,
        product_name: "",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductInput(product, 'create')).toThrow(
        "Failed to create product, invalid product name"
      );
    });

    it("should throw an error for invalid image", () => {
      const product = {
        day_of_week: "monday",
        price: 10.5,
        product_name: "Valid Product",
        image: "",
      };

      expect(() => ValidateProductInput(product, 'create')).toThrow(
        "Failed to create product, invalid image"
      );
    });
  });
  describe("product update", () => {
    it("should not throw an error for valid input", () => {
      const product = {
        day_of_week: "monday",
        price: 10.5,
        product_name: "Valid Product",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductUpdate(product, "update")).not.toThrow();
    });

    it("should throw an error for invalid day_of_week", () => {
      const product = {
        day_of_week: "invalid-day",
        price: 10.5,
        product_name: "Valid Product",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductUpdate(product, 'update')).toThrow(
        "Failed to update product, invalid-day is an invalid day_of_week"
      );
    });

    it("should throw an error for invalid price", () => {
      const product = {
        day_of_week: "monday",
        price: "not-a-number",
        product_name: "Valid Product",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductUpdate(product, 'update')).toThrow(
        "Failed to update product, invalid price"
      );
    });

    it("should throw an error for invalid product name", () => {
      const product = {
        day_of_week: "monday",
        price: 10.5,
        product_name: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        image: "http://example.com/image.png",
      };

      expect(() => ValidateProductUpdate(product, 'update')).toThrow(
        "Failed to update product, invalid product name"
      );
    });

    it("should throw an error for invalid image", () => {
      const product = {
        day_of_week: "monday",
        price: 10.5,
        product_name: "Valid Product",
        image: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      };

      expect(() => ValidateProductUpdate(product, 'update')).toThrow(
        "Failed to update product, invalid image"
      );
    });
  });
});
