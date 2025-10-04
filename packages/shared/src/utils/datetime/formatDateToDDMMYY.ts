/**
 * Formats a Date object into a string with the format DD.MM.YYYY.
 * @param {Date} date - The date to format.
 * @returns {string} The formatted date string.
 */
export const formatDateToDDMMYY = (date: Date): string => {
    // Create a new Date object from the input date
    const value = new Date(date);

    // Extract the year, month, and day from the date
    const day = value.getDate().toString().padStart(2, "0");
    const month = (value.getMonth() + 1).toString().padStart(2, "0");
    const year = value.getFullYear().toString().slice(2);

    // Return the formatted date string
    return `${day}.${month}.${year}`;
};