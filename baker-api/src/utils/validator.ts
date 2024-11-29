export const CheckNumericField = (
  input: number,
  isFloat: boolean,
  canBeNegative: boolean,
  canBeZero: boolean
): string[] => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Can't be null");
  } else {
    if (!isFloat && IsFloat(input)) {
      errors.push("Can't be a float");
    }
    if (!canBeNegative && IsNegative(input)) {
      errors.push("Can't be negative");
    }
    if (!canBeZero && IsZero(input)) {
      errors.push("Can't be zero");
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
  maxLength: number,
  minLength: number
) => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Can't be null");
  } else {
    if (IsLongerThen(input, maxLength)) {
      errors.push(`Can't be longer then ${maxLength}`);
    }
    if (IsShorterThen(input, minLength)) {
      errors.push(`Can't be shorter then ${minLength}`);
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
export const CheckDayOfWeek = (input: string) => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Can't be null");
  } else {
    if (IsDayOfWeek(input)) {
      errors.push(`${input} is not a valid day of the week`);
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
export const CheckDatTime = (input: string) => {
    return input
};
export const CheckPasswordIsSafe = () => {};
const IsNull = (input: unknown): boolean => {
  return input === null || typeof input === "undefined";
};
