/**
 * Official Covenant House California 24/7 site lines.
 * Source: https://covenanthousecalifornia.org/get-help (verified 2026-12-19).
 * Do not substitute the Los Angeles number for other cities.
 */

export const COVENANT_CA_GET_HELP =
  "https://covenanthousecalifornia.org/get-help";

/** @type {ReadonlyArray<{ id: string, city: string, county: string, phone: string, ages: string }>} */
export const COVENANT_CA_SITES = Object.freeze([
  {
    id: "covenant-los-angeles",
    city: "Los Angeles",
    county: "Los Angeles",
    phone: "323-461-3131",
    ages: "18-24",
  },
  {
    id: "covenant-anaheim",
    city: "Anaheim",
    county: "Orange",
    phone: "562-379-4110",
    ages: "18-24",
  },
  {
    id: "covenant-oakland",
    city: "Oakland",
    county: "Alameda",
    phone: "510-379-1010",
    ages: "18-24",
  },
  {
    id: "covenant-hayward",
    city: "Hayward",
    county: "Alameda",
    phone: "510-295-4030",
    ages: "18-24",
  },
  {
    id: "covenant-santa-clara",
    city: "Santa Clara",
    county: "Santa Clara",
    phone: "408-703-9503",
    ages: "18-24",
  },
]);

/**
 * Compact sentence listing every official California 24/7 site line.
 * @returns {string}
 */
export function covenantCaPhoneList() {
  return COVENANT_CA_SITES.map((s) => `${s.city} ${s.phone}`).join(" · ");
}

/**
 * One catalog listing that points youth to the official get-help page.
 * @returns {string}
 */
export function covenantCaOverviewBlurb() {
  return `24/7 shelter and crisis help for youth ages 18–24. Call the nearest official site: ${covenantCaPhoneList()}. Confirm the current numbers at the official get-help page.`;
}
