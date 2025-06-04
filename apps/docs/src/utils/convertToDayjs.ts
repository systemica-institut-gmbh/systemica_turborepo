import dayjs, { Dayjs } from "dayjs";

// Helper function to parse date strings properly
export const convertToDayjs = (dateValue: string | Date | Dayjs | null | undefined): Dayjs | null => {
  if (!dateValue) return null;

  // If dateValue is already a dayjs object
  if (dayjs.isDayjs(dateValue)) return dateValue as Dayjs;

  // If it's a Date object
  if (dateValue instanceof Date) return dayjs(dateValue);

  // If it's a string, handle different formats
  if (typeof dateValue === "string") {
    // Try parse with explicit format
    const parsedDate = dayjs(dateValue, "DD.MM.YYYY", true);
    if (parsedDate.isValid()) return parsedDate;

    // Fall back to standard parsing
    return dayjs(dateValue);
  }

  return dayjs(dateValue);
};

export const muiMaxDate: Dayjs = dayjs("31.12.2099", "DD.MM.YYYY"); // MUI's max date limit
