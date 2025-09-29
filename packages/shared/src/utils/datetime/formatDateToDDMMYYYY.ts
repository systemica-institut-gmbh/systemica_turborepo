/**
 * Formats a Date object into a string with the format DD.MM.YYYY.
 * @param {Date} date - The date to format.
 * @returns {string} The formatted date string.
 */
export const formatDateToDDMMYYYY = (date: Date): string => {
    // Create a new Date object from the input date
    const value = new Date(date);

    // Extract the year, month, and day from the date
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");

    // Return the formatted date string
    return `${day}.${month}.${year}`;
};