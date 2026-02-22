module.exports = {
  // Example: join array values nicely
  join: (arr, sep = ", ") => (Array.isArray(arr) ? arr.join(sep) : ""),

  // Example: year range formatting
  dateRange: (start, end) => {
    const safeStart = start || "";
    const safeEnd = end || "Present";
    return `${safeStart} — ${safeEnd}`;
  },

  // Example: basic equality check for conditional rendering
  eq: (a, b) => a === b,

  // Example: uppercase
  upper: (str) => (typeof str === "string" ? str.toUpperCase() : "")
};