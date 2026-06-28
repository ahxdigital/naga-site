// ---------------------------------------------------------------------------
// Central configuration for the wotFood API.
//
// These two values change per shop and when moving from staging to production,
// so we keep them in ONE place instead of scattering them through the code.
//
// They can be overridden without touching this file by setting environment
// variables in a ".env" file (see the .env in the project root):
//   VITE_API_BASE_URL=...
//   VITE_COMPANY_ID=...
// If those variables are not set, the safe defaults below are used.
// ---------------------------------------------------------------------------

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://neo.wotfood.co.uk";

export const COMPANY_ID = Number(import.meta.env.VITE_COMPANY_ID) || 10;
