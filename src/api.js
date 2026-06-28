// ---------------------------------------------------------------------------
// The single place where the app talks to the wotFood public API.
//
// Every wotFood endpoint works the same way: a POST request with a JSON body
// of { companyId }. So we write that pattern once in postToApi(), then add a
// small, clearly-named function per endpoint.
//
// The base URL and company ID live in config.js (and can be overridden in the
// .env file), so nothing in here is hardcoded to one shop.
// ---------------------------------------------------------------------------

import { API_BASE_URL, COMPANY_ID } from "./config";

// Sends a POST request to one wotFood endpoint and returns the parsed JSON.
// Every request includes the companyId; `extraBody` adds any other fields a
// specific endpoint needs (e.g. productId for the options endpoint).
async function postToApi(endpoint, extraBody = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ companyId: COMPANY_ID, ...extraBody }),
  });

  // fetch() does NOT throw on errors like 404/500, so we check ourselves.
  if (!response.ok) {
    throw new Error(`Request to ${endpoint} failed (HTTP ${response.status})`);
  }

  return response.json();
}

// --- One function per endpoint ---------------------------------------------

// Shop info. The API wraps the shop in a single-element array, e.g. [ {...} ],
// so we unwrap it here and hand back a plain object (name, address, phone, ...).
export async function fetchShopDetails() {
  const data = await postToApi("/api/public/shop-details");
  return Array.isArray(data) ? data[0] : data;
}

// Menu: a flat list of dishes, each with name, price (in pence) and category.
export function fetchMenuData() {
  return postToApi("/api/public/menu-data");
}

// Opening times: a list of 7 objects, one per day, with open/close hour+minute.
export function fetchOpeningTimes() {
  return postToApi("/api/public/opening-times");
}

// Options for one dish (only needed when a dish has has_options = true).
// Returns a flat list of option rows: { id, title, name, price (pence),
// option_kind: "pick-one" | "pick-many", product_id }.
export function fetchItemOptions(productId) {
  return postToApi("/api/public/item-extra-options", { productId });
}

// --- Convenience: load everything the app needs in one go ------------------

// Fetches all three at the same time (faster than one after another) and
// returns them bundled together as { shop, menu, openingTimes }.
export async function fetchAllShopData() {
  const [shop, menu, openingTimes] = await Promise.all([
    fetchShopDetails(),
    fetchMenuData(),
    fetchOpeningTimes(),
  ]);

  return { shop, menu, openingTimes };
}
