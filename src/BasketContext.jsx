// ---------------------------------------------------------------------------
// Shares ONE basket across the whole app.
//
// React "context" is a way to make a piece of state available to any component
// without passing it down through every level by hand. We keep the basket array
// in state here and expose:
//   - addDish:  add one of a dish (no options for now)
//   - count:    how many items are in the basket
//   - total:    the basket total, in pence
//   - basket:   the raw list of lines (for later steps, e.g. a cart drawer)
//
// All the actual maths lives in basket.js (the tested logic). This file just
// holds the state and calls into it.
// ---------------------------------------------------------------------------

import { createContext, useContext, useState } from "react";
import {
  addItem,
  removeLine,
  setQuantity,
  basketCount,
  basketTotal,
} from "./basket";

const BasketContext = createContext(null);

export function BasketProvider({ children }) {
  const [basket, setBasket] = useState([]);

  // Add one of a dish. `options` stays empty for now; the options picker is a
  // later step. We hand the work to the tested addItem() from basket.js.
  function addDish(dish, options = []) {
    setBasket((current) => addItem(current, dish, options));
  }

  // Change a line's quantity (the tested setQuantity removes it if it hits 0).
  function changeQuantity(lineId, quantity) {
    setBasket((current) => setQuantity(current, lineId, quantity));
  }

  // Remove a whole line outright.
  function removeFromBasket(lineId) {
    setBasket((current) => removeLine(current, lineId));
  }

  // Recalculated from the basket on every change.
  const count = basketCount(basket);
  const total = basketTotal(basket);

  const value = {
    basket,
    addDish,
    changeQuantity,
    removeFromBasket,
    count,
    total,
  };

  return (
    <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
  );
}

// Convenience hook so a component can just call useBasket().
export function useBasket() {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error("useBasket must be used inside a BasketProvider");
  }
  return context;
}
