import { Response } from "express";
import { employees } from "../entities/employeesEntity";
import { hashPassword } from "../utils/hashPassword";
import crypto from "crypto";
import { EmployeeInput, OrderCompletedUpdate, OrderInput, ProductInput, User } from "../types";

const IsNull = (input: unknown): boolean => {
  return input === null || typeof input === "undefined";
};

export const CheckNumericField = (
  input: number,
  isFloat: boolean = false,
  canBeNegative: boolean = false,
  canBeZero: boolean = false
): string[] => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Input can't be null");
  } else if (isNaN(+input)) {
    errors.push("Input can't be a string");
  } else {
    if (!isFloat && IsFloat(input)) {
      errors.push("Input can't be a float");
    }
    if (!canBeNegative && IsNegative(input)) {
      errors.push("Input can't be negative");
    }
    if (!canBeZero && IsZero(input)) {
      errors.push("Input can't be zero");
    }
  }
  return errors;
};

const IsFloat = (input: number): boolean => {
  return input % 1 !== 0;
};

const IsNegative = (input: number): boolean => {
  return input < 0;
};

const IsZero = (input: number): boolean => {
  return input === 0;
};

export const CheckStringField = (
  input: string,
  maxLength: number = 64,
  minLength: number = 3,
  mustIncludesDot: boolean = false
): string[] => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Input can't be null");
  } else {
    const trimmedInput = input.trim();
    if (maxLength !== undefined && IsLongerThen(trimmedInput, maxLength)) {
      errors.push(`Input can't be longer then ${maxLength}`);
    }
    if (minLength !== undefined && IsShorterThen(trimmedInput, minLength)) {
      errors.push(`Input can't be shorter then ${minLength}`);
    }
    if (mustIncludesDot && !trimmedInput.includes(".")) {
      errors.push(`Input has to have a dot`);
    }
  }
  return errors;
};

const IsLongerThen = (input: string, maxLength: number): boolean => {
  return input.length > maxLength;
};

const IsShorterThen = (input: string, minLength: number): boolean => {
  return input.length < minLength;
};

export const CheckDayOfWeek = (
  input: string,
) => {
  if (IsNull(input)) {
    throw new Error(
      `null is an invalid day_of_week`
    );
  } else {
    if (!IsDayOfWeek(input)) {
      throw new Error(
        `${input} is an invalid day_of_week`
      );
    }
  }
};

const IsDayOfWeek = (input: string): boolean => {
  const dayOfWeeks = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];
  return dayOfWeeks.includes(input);
};

export const CheckDateTime = (
  input: string,
  canBeInThePast: boolean = true,
  canBeToday: boolean = true,
  monthsInTheFuture: number = 0,
): string[] => {
  const errors: string[] = [];
  if (IsNull(input)) {
    throw new Error(
      `invalid date format`
    );
  } else {
    if (!IsDate(input)) {
      throw new Error(
        `${input} is not a valid date format`
      );
    }
    if (!canBeToday && IsToday(input)) {
      throw new Error(
        `date can't be today`
      );
    }
    if (!canBeInThePast && IsInThePast(input)) {
      throw new Error(
        `date has to be in the future`
      );
    }

    if (
      monthsInTheFuture &&
      monthsInTheFuture !== 0 &&
      !isWithinXMonths(input, monthsInTheFuture)
    ) {
      throw new Error(
        `date can't be more then ${monthsInTheFuture} months in the future`
      );
    }
  }

  return errors;
};

export const CheckPaymentType = (
  isPaid: boolean,
  payment_type: string,
  validPaymentTypes: string[]
) => {
  if ((!payment_type && isPaid) || (!validPaymentTypes.includes(payment_type) && isPaid)) {
    throw new Error(`${payment_type} is an invalid payment type`);
  }
}

const IsDate = (input: string): boolean => {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(input)) {
    return false;
  }
  const [year, month, day] = input.split("-");
  const date = new Date(Date.UTC(+year, +month - 1, +day));
  return (
    date instanceof Date &&
    date !== null &&
    input === date.toISOString().split("T")[0]
  );
};

const IsInThePast = (input: string): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const inputDate = new Date(input);

  return inputDate < today;
};

const IsToday = (input: string): boolean => {
  let today = new Date();
  let [year, month, day] = today.toISOString().split("T")[0].split("-");
  today = new Date(Date.UTC(+year, +month - 1, +day));

  let inputDate = new Date();
  [year, month, day] = new Date(input).toISOString().split("T")[0].split("-");
  inputDate = new Date(Date.UTC(+year, +month - 1, +day));

  return today.getDate() === inputDate.getDate();
};

const isWithinXMonths = (input: string, months: number): boolean => {
  const inputDate = new Date(input);
  const xMonthsLater = new Date();
  xMonthsLater.setMonth(xMonthsLater.getMonth() + months);
  return inputDate <= xMonthsLater;
};

export const CheckPasswordIsSafe = (
  input: string,
  minLength: number = 8,
  maxLength: number = 64,
  needsSpecialCharacter: boolean = true,
  needsUpperCaseCharacter: boolean = true,
  needsLowerCaseCharacter: boolean = true,
  needsNumberCharacter: boolean = true
): string[] => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Input can't be null");
  } else {
    if (IsShorterThen(input, minLength)) {
      errors.push(
        `Password has to have a min length of ${minLength} characters`
      );
    }
    if (IsLongerThen(input, maxLength)) {
      errors.push(
        `Password has to have a max length of ${maxLength} characters`
      );
    }
    if (needsLowerCaseCharacter && !HasLowerCaseCharacters(input)) {
      errors.push(`Password has to have at least one lowercase character`);
    }
    if (needsUpperCaseCharacter && !HasUpperCaseCharacters(input)) {
      errors.push(`Password has to have at least one uppercase character`);
    }
    if (needsNumberCharacter && !HasNumberCharacters(input)) {
      errors.push(`Password has to have at least one number character`);
    }
    if (needsSpecialCharacter && !HasSpecialCharacter(input)) {
      errors.push(`Password has to have at least one special character`);
    }
  }
  return errors;
};

const HasSpecialCharacter = (input: string): boolean => {
  const specialCharRegex = /[!@#$%^&*().?:|<>_-]/;
  return specialCharRegex.test(input);
};

const HasUpperCaseCharacters = (input: string): boolean => {
  const upperCaseRegex = /[A-Z]/;
  return upperCaseRegex.test(input);
};

const HasLowerCaseCharacters = (input: string): boolean => {
  const lowerCaseRegex = /[a-z]/;
  return lowerCaseRegex.test(input);
};

const HasNumberCharacters = (input: string): boolean => {
  const numberRegex = /[0-9]/;
  return numberRegex.test(input);
};

export const ValidateLogin = (
  username: string,
  password: string,
  res: Response
): boolean => {
  if (CheckStringField(username, 100).length > 0) {
    res.status(400).json({
      errors: [
        {
          message:
            "Failed to login, invalid username format username cannot exceed 100 characters or be shorter then 3",
        },
      ],
    });
    return false;
  }

  if (CheckStringField(username, undefined, undefined, true).length > 0) {
    res.status(400).json({
      errors: [
        {
          message:
            "Failed to login, invalid username format use first_name.last_name",
        },
      ],
    });
    return false;
  }

  if (CheckStringField(password).length > 0) {
    res
      .status(400)
      .json({ errors: [{ message: "Failed to login, no password given" }] });
    return false;
  }
  const [first_name, last_name] = username.toLowerCase().split(".", 2);
  if (
    CheckStringField(first_name).length > 0 ||
    CheckStringField(last_name).length > 0
  ) {
    res.status(400).json({
      errors: [
        {
          message:
            "Failed to login, invalid username format first and last name are required",
        },
      ],
    });
    return false;
  }
  return true;
};

export const ValidateHashedPassword = (
  password: string,
  user: employees,
  res: Response
): boolean => {
  const hashedPassword = hashPassword(
    password,
    user.people_id + "_" + user.person.first_name
  );
  const hashedPasswordBuffer = Buffer.from(hashedPassword, "utf8");
  const storedPasswordHashBuffer = Buffer.from(user.password, "utf8");
  if (
    hashedPasswordBuffer.length !== storedPasswordHashBuffer.length ||
    !crypto.timingSafeEqual(hashedPasswordBuffer, storedPasswordHashBuffer)
  ) {
    res
      .status(401)
      .json({ errors: [{ message: "Failed to login, invalid credentials" }] });
    return false;
  }
  return true;
};

export const UserIsAdmin = (
  user: User | undefined
) => {
  console.log(user)
  if (!user) {
    throw new Error(
      `user is not authenticated`
    );
  }
  if (!user.is_admin) {
    throw new Error(
      `admin permissions required`
    );
  }
};

export const ValidateEmployeeInput = (employee: EmployeeInput) => {
  employee.first_name = employee.first_name.trim();
  employee.last_name = employee.last_name.trim();
  employee.password = employee.password.trim();
  if (
    !employee.first_name ||
    !employee.last_name ||
    !employee.image ||
    typeof employee.is_admin === "undefined" ||
    typeof employee.active === "undefined" ||
    typeof employee.difficulty === "undefined"
  ) {
    throw new Error("Failed to create employee, missing required fields");
  }
  if (CheckStringField(employee.first_name, 20, 3).length > 0) {
    throw new Error(
      "Failed to create employee, first name should be a string between 3 and 20 characters"
    );
  }
  if (CheckStringField(employee.last_name, 20, 3).length > 0) {
    throw new Error(
      "Failed to create employee, first name should be a string between 3 and 20 characters"
    );
  }
  if (CheckPasswordIsSafe(employee.password).length > 0) {
    throw new Error(
      "Failed to create employee, password should be between 8 and 64 characters, have a special character, a lowercase character, a uppercase character and a number"
    );
  }
};

export const IsPersonSet = (order: OrderInput): boolean => {
  return !IsNull(order.first_name) && !IsNull(order.last_name)
}

export const ValidateOrderInput = (order: OrderInput) => {
  if (!IsPersonSet(order) && !order.site_id) {
    throw new Error(
      "Failed to create order, no recipient was given set either first_name and last_name or site_id"
    );
  }
  if (IsPersonSet(order) && order.site_id) {
    throw new Error(
      "Failed to create order, too many recipients were given set either first_name and last_name or site_id not both"
    );
  }
  try {
    CheckDateTime(order.order_date, false, true, 3);
    CheckPaymentType(order.paid, order.payment_type, ["payconiq", "cash",'bancontact']);
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(`Failed to create order, ${err.message}`)
    }
  }

};

export const ValidateProductInput = (product: ProductInput, action: string) => {
  try {
    CheckDayOfWeek(product.day_of_week.toString());
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(
        `Failed to ${action} product, ${err.message}`
      );
    }
  }

  if (CheckNumericField(product.price, true, false, false).length > 0) {
    throw new Error(`Failed to ${action} product, invalid price`);
  }
  if (CheckStringField(product.product_name, 64, 2).length > 0) {
    throw new Error(`Failed to ${action} product, invalid product name`);
  }
  if (CheckStringField(product.image, 120).length > 0) {
    throw new Error(`Failed to ${action} product, invalid image`);
  }
};

export const ValidateProductUpdate = (product: ProductInput, action: string) => {
  if (product.day_of_week) {
    try {
      CheckDayOfWeek(product.day_of_week.toString());
    } catch (err) {
      if (err instanceof Error) {
        throw new Error(
          `Failed to ${action} product, ${err.message}`
        );
      }
    }
  }
  if (product.price) {
    if (CheckNumericField(product.price, true, false, false).length > 0) {
      throw new Error(`Failed to ${action} product, invalid price`);
    }
  }
  if (product.product_name) {
    if (CheckStringField(product.product_name, 64, 2).length > 0) {
      throw new Error(`Failed to ${action} product, invalid product name`);
    }
  }
  if (product.image) {
    if (CheckStringField(product.image, 120).length > 0) {
      throw new Error(`Failed to ${action} product, invalid image`);
    }
  }
};
export const ValidateOrderCompletedUpdate = (order: OrderCompletedUpdate, action: string) => {
  if (!CheckNumericField(order.id)) {
    throw new Error(`Faild to ${action} order, invalid order ID`)
  }
  if (!CheckNumericField(order.employee_id)) {
    throw new Error(`Faild to ${action} order, invalid employee ID`)
  }
  if (order.payment_type) {
    try {
      CheckPaymentType(true, order.payment_type, ["payconiq", "cash", 'bancontact'])
    } catch (e) {
      if (e instanceof Error)
        throw new Error(`Faild to ${action} order, ${e.message}`)
    }
  }
}

