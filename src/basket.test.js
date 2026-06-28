// ---------------------------------------------------------------------------
// Hand-written unit tests for the basket logic.
//
// Each test sets up a small basket, performs one action, and checks the result
// is exactly what we expect. Because money bugs are serious, we check the
// pence totals to the exact penny.
//
// Run with:  npm test
// ---------------------------------------------------------------------------

import { describe, it, expect } from "vitest";
import {
  addItem,
  removeLine,
  setQuantity,
  basketTotal,
  basketCount,
} from "./basket";
import { formatPrice } from "./menu";

// Some pretend dishes to use in the tests (prices in pence, like the real API).
const onionBhaji = { id: 1683, name: "Onion Bhaji", price: 295 };
const pilauRice = { id: 1601, name: "Pilau Rice", price: 325 };

// A dish that has options, plus two different option choices for it.
const curry = { id: 2001, name: "Naga Curry", price: 800 };
const mild = { id: 10, name: "Mild", price: 0 };
const extraHot = { id: 11, name: "Extra Hot", price: 50 };

describe("adding items", () => {
  it("adds a new dish as a line with quantity 1", () => {
    const basket = addItem([], onionBhaji);

    expect(basket).toHaveLength(1);
    expect(basket[0].name).toBe("Onion Bhaji");
    expect(basket[0].quantity).toBe(1);
    expect(basket[0].unitPrice).toBe(295);
  });

  it("combines the same dish (no options) into one line and raises quantity", () => {
    let basket = addItem([], onionBhaji);
    basket = addItem(basket, onionBhaji);

    expect(basket).toHaveLength(1); // still ONE line...
    expect(basket[0].quantity).toBe(2); // ...with quantity 2
  });

  it("does not change the original basket (returns a new one)", () => {
    const original = [];
    const updated = addItem(original, onionBhaji);

    expect(original).toHaveLength(0); // original untouched
    expect(updated).toHaveLength(1);
  });
});

describe("the total adds up correctly (in pence)", () => {
  it("sums unit price times quantity across lines", () => {
    let basket = addItem([], onionBhaji); // 295
    basket = addItem(basket, onionBhaji); // 295 -> 2 x 295 = 590
    basket = addItem(basket, pilauRice); // + 325

    // 2 x 295 + 1 x 325 = 590 + 325 = 915 pence
    expect(basketTotal(basket)).toBe(915);
    expect(basketCount(basket)).toBe(3); // 3 items in total
  });

  it("an empty basket totals 0", () => {
    expect(basketTotal([])).toBe(0);
    expect(basketCount([])).toBe(0);
  });
});

describe("changing quantity", () => {
  it("sets a line to an exact quantity", () => {
    let basket = addItem([], pilauRice);
    basket = setQuantity(basket, basket[0].id, 4);

    expect(basket[0].quantity).toBe(4);
    expect(basketTotal(basket)).toBe(4 * 325); // 1300 pence
  });

  it("removes the line when quantity is set to 0", () => {
    let basket = addItem([], pilauRice);
    basket = setQuantity(basket, basket[0].id, 0);

    expect(basket).toHaveLength(0);
  });
});

describe("removing items", () => {
  it("removes a whole line by its id", () => {
    let basket = addItem([], onionBhaji);
    basket = addItem(basket, pilauRice);

    const bhajiLineId = basket[0].id;
    basket = removeLine(basket, bhajiLineId);

    expect(basket).toHaveLength(1);
    expect(basket[0].name).toBe("Pilau Rice");
  });
});

describe("pence -> pounds conversion (display only)", () => {
  it("formats pence as a £ string with two decimals", () => {
    expect(formatPrice(375)).toBe("£3.75");
    expect(formatPrice(70)).toBe("£0.70");
    expect(formatPrice(0)).toBe("£0.00");
    expect(formatPrice(915)).toBe("£9.15");
  });
});

describe("different options = separate lines", () => {
  it("keeps the same dish with DIFFERENT options as two separate lines", () => {
    let basket = addItem([], curry, [mild]); // Naga Curry, Mild
    basket = addItem(basket, curry, [extraHot]); // Naga Curry, Extra Hot

    expect(basket).toHaveLength(2); // two separate lines
    // Extra Hot adds 50p, so the two unit prices differ.
    expect(basket[0].unitPrice).toBe(800); // 800 + 0
    expect(basket[1].unitPrice).toBe(850); // 800 + 50
  });

  it("combines the same dish with the SAME options into one line", () => {
    let basket = addItem([], curry, [extraHot]);
    basket = addItem(basket, curry, [extraHot]);

    expect(basket).toHaveLength(1);
    expect(basket[0].quantity).toBe(2);
  });
});
