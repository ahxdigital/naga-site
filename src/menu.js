// ---------------------------------------------------------------------------
// Small shared helpers for turning the raw API data into display-friendly
// values. Kept in one place so every component formats things the same way.
// ---------------------------------------------------------------------------

// The API gives prices in pence (e.g. 375), so we turn them into "£3.75".
export function formatPrice(pence) {
  return `£${(pence / 100).toFixed(2)}`;
}

// The menu is one flat list of dishes, each tagged with a `category` name.
// This turns that flat list into groups so we can show one heading per category:
//   { "Rice": [dish, dish], "Veg Appetisers": [dish, ...], ... }
export function groupByCategory(dishes) {
  const groups = {};
  for (const dish of dishes) {
    const category = dish.category || "Other";
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(dish);
  }
  return groups;
}

// Spells out small numbers ("Thirteen") so headings can read naturally and
// still reflect the real count from the data. Falls back to digits if needed.
const NUMBER_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight",
  "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
  "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
];

export function numberToWord(n) {
  return NUMBER_WORDS[n] || String(n);
}
