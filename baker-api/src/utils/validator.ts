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
export const CheckDateTime = (
  input: string,
  canBeInThePast: boolean,
  canBeToday: boolean,
  monthsInTheFuture: number
) => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Can't be null");
  } else {
    if (!IsDate(input)) {
      errors.push(`${input} is not a valid date format`);
    }
    if (!canBeInThePast && IsInThePast(input)) {
      errors.push("Date has to be in the future");
    }
    if (!canBeToday && IsToday(input)) {
      errors.push("Date can't be today");
    }
    if (
      monthsInTheFuture &&
      monthsInTheFuture !== 0 &&
      !isWithinXMonths(input, monthsInTheFuture)
    ) {
      errors.push(
        `Date can't be more then ${monthsInTheFuture} months in the future`
      );
    }
  }

  return errors;
};
const IsDate = (input: string): boolean => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(input)) {
    return false;
  }

  const date = new Date(input);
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
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const inputDate = new Date(input);
  inputDate.setHours(0, 0, 0, 0);

  return today.getTime() === inputDate.getTime();
};
const isWithinXMonths = (input: string, months: number): boolean => {
  const inputDate = new Date(input);
  const xMonthsLater = new Date();
  xMonthsLater.setMonth(xMonthsLater.getMonth() + months);
  return inputDate <= xMonthsLater;
};
export const CheckPasswordIsSafe = (input: string, minLength: number, maxLength: number, needsSpecialCharacter: boolean, needsUpperCaseCharacter: boolean, needsLowerCaseCharacter: boolean, needsNumberCharacter: boolean) => {
  const errors: string[] = [];
  if (IsNull(input)) {
    errors.push("Can't be null");
  } else {
    if (IsShorterThen(input, minLength)) {
      errors.push(`Password has to have a min length of ${minLength} characters`)
    }
    if (IsLongerThen(input, maxLength)) {
      errors.push(`Password has to have a max length of ${maxLength} characters`)
    }
    if (needsLowerCaseCharacter && !HasLowerCaseCharacters(input)) {
      errors.push(`Password has to have at least one lowercase character`)
    }
    if (needsUpperCaseCharacter && !HasUpperCaseCharacters(input)) {
      errors.push(`Password has to have at least one uppercase character`)
    }
    if (needsNumberCharacter && !HasNumberCharacters(input)) {
      errors.push(`Password has to have at least one number character`)
    }
    if (needsSpecialCharacter && !HasSpecialCharacter(input)) {
      errors.push(`Password has to have at least one special character`)
    }

  }
  return errors
};
const HasSpecialCharacter = (input: string): boolean => {
  const specialCharRegex = /[!@#$%^&*().?:|<>_-]/;
  return specialCharRegex.test(input);
}
const HasUpperCaseCharacters = (input: string): boolean => {
  const upperCaseRegex = /[A-Z]/;
    return upperCaseRegex.test(input);
}
const HasLowerCaseCharacters = (input: string): boolean => {
  const lowerCaseRegex = /[a-z]/;
  return lowerCaseRegex.test(input);
}
const HasNumberCharacters = (input: string): boolean => {
  const numberRegex = /[0-9]/;
  return numberRegex.test(input);
}
const IsNull = (input: unknown): boolean => {
  return input === null || typeof input === "undefined";
};
