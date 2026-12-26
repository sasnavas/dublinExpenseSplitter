/**
 * Shared formatting helpers used by the dashboard modules.
 * All money in the app is stored and displayed in Euro (EUR).
 */

/**
 * Formats a numeric amount as Euro currency, for example 30 -> "€30.00".
 * Uses the Irish locale so the euro symbol and decimal separator match the demo data.
 *
 * @param {number|string|null|undefined} amount
 * @returns {string}
 */
function formatEuro(amount) {
    const value = Number(amount);
    if (!Number.isFinite(value)) {
        return "€0.00";
    }

    return new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}

/**
 * Formats an ISO date string (yyyy-MM-dd) as a short readable date,
 * for example "2026-12-10" -> "10 Dec 2026".
 * The date is parsed as local midnight so timezones cannot shift the day backwards.
 *
 * @param {string} isoDate
 * @returns {string}
 */
function formatExpenseDate(isoDate) {
    if (!isoDate) {
        return "";
    }

    const datePart = String(isoDate).slice(0, 10);
    const date = new Date(`${datePart}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
        return datePart;
    }

    return date.toLocaleDateString("en-IE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

/**
 * Returns today's date as yyyy-MM-dd for the native date input default value.
 *
 * @returns {string}
 */
function getTodayInputDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}
