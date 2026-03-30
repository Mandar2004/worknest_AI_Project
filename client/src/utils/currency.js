/**
 * Formats a number as Indian Rupee (INR) currency.
 * @param {number|string} amount - The amount to format.
 * @returns {string} - The formatted currency string (e.g., "₹ 1,200").
 */
export const formatCurrency = (amount) => {
    const number = Number(amount);
    if (isNaN(number)) return '₹ 0';

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(number);
};
