import { WeekDay } from "../types/index";
export const getNextDateByDayOfWeek = (
  targetDayOfWeek: WeekDay | string
): Date => {
  let formattedDayOfWeek: WeekDay = WeekDay.monday;
  if (typeof targetDayOfWeek === "string") {
    const isWeekday = stringToEnum(targetDayOfWeek);
    if (isWeekday) {
      formattedDayOfWeek = isWeekday;
    }
  } else {
    formattedDayOfWeek = targetDayOfWeek;
  }
  const date = new Date();
  const dayOfWeek = date.getDay();
  const daysUntilNext = (formattedDayOfWeek - dayOfWeek + 7) % 7 || 7;
  const nextDate = new Date();
  nextDate.setDate(date.getDate() + daysUntilNext);
  return nextDate;
};
export const stringToEnum = (value: string): WeekDay | null => {
  return Object.values(WeekDay).includes(value as unknown as WeekDay)
    ? (value as unknown as WeekDay)
    : null;
};
