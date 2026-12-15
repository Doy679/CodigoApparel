const LETTERS = /\p{L}/gu;

/**
 * One casing for product names. A name typed entirely in capitals ("C • BLACK ACID WASH 01")
 * becomes title case ("C • Black Acid Wash 01") so it matches the rest of the catalogue. Single
 * letters, numbers and symbols are kept. A name that already has mixed case is left alone.
 */
export function normalizeProductName(name: string): string {
  const clean = name.trim().replace(/\s+/g, " ");
  const isAllCaps = clean !== clean.toLowerCase() && clean === clean.toUpperCase();
  if (!isAllCaps) return clean;

  return clean
    .split(" ")
    .map((word) => {
      const letterCount = (word.match(LETTERS) ?? []).length;
      if (letterCount < 2) return word;
      return word.toLowerCase().replace(/\p{L}/u, (first) => first.toUpperCase());
    })
    .join(" ");
}
