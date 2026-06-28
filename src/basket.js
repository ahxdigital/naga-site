// ---------------------------------------------------------------------------
// Basket logic (pure functions, no UI).
//
// MONEY RULE: every amount here is in PENCE (whole numbers). We never do maths
// in pounds, because 0.1 + 0.2 !== 0.3 in floating point and that causes
// rounding bugs with money. Pence are whole numbers, so they add up exactly.
// We only convert to pounds at the very end, for display (see formatPrice).
//
// A "basket" is just an array of "lines". Each line is one row in the cart:
//   {
//     id:        a unique key for this exact dish + options combination
//     dishId:    which dish it is
//     name:      the dish name (kept for display)
//     options:   the chosen options (empty array if the dish has none)
//     unitPrice: price of one, in pence (dish price + any option prices)
//     quantity:  how many of this exact line
//   }
//
// Two of the SAME dish with the SAME options share one line (quantity goes up).
// The SAME dish with DIFFERENT options becomes a SEPARATE line.
// ---------------------------------------------------------------------------

// Builds the unique key that decides whether two items share a line.
// Same dish + same options (in any order) -> same key -> they combine.
// We sort the option ids so that picking options in a different order still
// produces the same key.
function lineKey(dishId, options) {
  const optionPart = options
    .map((option) => option.id)
    .sort()
    .join(",");

  return optionPart ? `${dishId}:${optionPart}` : String(dishId);
}

// The price of a single unit: the dish price plus the price of any chosen
// options. Everything stays in pence.
// Sum of the chosen options' prices, in pence. Exported so the options picker
// can show a live total using the exact same maths the basket uses.
export function optionsTotal(options) {
  return options.reduce((sum, option) => sum + (option.price || 0), 0);
}

function unitPriceOf(dish, options) {
  return dish.price + optionsTotal(options);
}

// Adds one of `dish` (with the given options) to the basket.
// Returns a NEW basket array — it never changes the one passed in.
export function addItem(basket, dish, options = []) {
  const key = lineKey(dish.id, options);
  const existing = basket.find((line) => line.id === key);

  if (existing) {
    // Already in the basket with these exact options: just add one more.
    return basket.map((line) =>
      line.id === key ? { ...line, quantity: line.quantity + 1 } : line
    );
  }

  // New line.
  return [
    ...basket,
    {
      id: key,
      dishId: dish.id,
      name: dish.name,
      options,
      unitPrice: unitPriceOf(dish, options),
      quantity: 1,
    },
  ];
}

// Removes a whole line (regardless of its quantity). Returns a NEW basket.
export function removeLine(basket, lineId) {
  return basket.filter((line) => line.id !== lineId);
}

// Sets the quantity of one line. A quantity of 0 (or less) removes the line,
// so the basket never holds "0 of something". Returns a NEW basket.
export function setQuantity(basket, lineId, quantity) {
  if (quantity <= 0) {
    return removeLine(basket, lineId);
  }

  return basket.map((line) =>
    line.id === lineId ? { ...line, quantity } : line
  );
}

// The grand total of the basket, in PENCE.
export function basketTotal(basket) {
  return basket.reduce(
    (sum, line) => sum + line.unitPrice * line.quantity,
    0
  );
}

// The total number of items in the basket (sum of all quantities).
// Two lines of quantity 2 and 3 means a count of 5.
export function basketCount(basket) {
  return basket.reduce((sum, line) => sum + line.quantity, 0);
}
