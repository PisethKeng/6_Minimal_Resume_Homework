const Handlebars = require("handlebars");

module.exports = {
  join: (array, separator) => array.join(separator),
  toUpperCase: (str) => str.toUpperCase(),
  formatDate: (date) => new Date(date).toLocaleDateString(),
  dateRange: (start, end) => {
    if (!start) return "";
    const startDate = new Date(start).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    if (!end) return `${startDate} - Present`;
    const endDate = new Date(end).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    return `${startDate} - ${endDate}`;
  },
  eq: (a, b) => a === b,
  // Add more helpers as needed
};