/** Pure helpers, kept free of imports so `npm test` can run them directly. */

/** "arvind.shelke@devdynamics.ai" -> "Arvind Shelke" */
export const displayName = (email: string) =>
  email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

/** Longest stretch of consecutive non-zero values. */
export const longestRun = (values: number[]) => {
  let best = { start: 0, length: 0 };
  let start = 0;
  values.forEach((value, i) => {
    if (value <= 0) start = i + 1;
    else if (i - start + 1 > best.length) best = { start, length: i - start + 1 };
  });
  return best;
};

/** Heat step 0-4 for a value against the largest value shown. */
export const heatLevel = (value: number, max: number) =>
  value <= 0 || max <= 0 ? 0 : Math.min(4, Math.ceil((value / max) * 4));

/** Counting rows would reuse an id after a removal, so go past the highest. */
export const nextId = (items: { id: number }[]) =>
  items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
