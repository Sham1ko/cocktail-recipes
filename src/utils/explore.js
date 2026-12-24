export const EXPLORE_GROUPS = ["category", "glass", "alcohol"];

export const QUERY_KEYS = {
  category: "cat",
  glass: "glass",
  alcohol: "alc",
};

// Applied whenever no filter group is active (first visit without query
// params, or after clearing every chip): the page never sits empty.
export const DEFAULT_SELECTION = Object.freeze({
  category: "Cocktail",
  glass: null,
  alcohol: null,
});

export function isSameSelection(a, b) {
  return EXPLORE_GROUPS.every(
    (group) => (a?.[group] ?? null) === (b?.[group] ?? null),
  );
}

export function hasAnySelection(selection) {
  return EXPLORE_GROUPS.some((group) => Boolean(selection?.[group]));
}

export function effectiveSelection(selection) {
  if (hasAnySelection(selection)) {
    return {
      category: selection?.category ?? null,
      glass: selection?.glass ?? null,
      alcohol: selection?.alcohol ?? null,
    };
  }

  return { ...DEFAULT_SELECTION };
}

export function selectionFromQuery(query, options) {
  const selection = { category: null, glass: null, alcohol: null };

  for (const group of EXPLORE_GROUPS) {
    const value = query?.[QUERY_KEYS[group]];

    if (
      typeof value === "string" &&
      Array.isArray(options?.[group]) &&
      options[group].includes(value)
    ) {
      selection[group] = value;
    }
  }

  return selection;
}

export function queryFromSelection(selection) {
  const normalized = {
    category: selection?.category ?? null,
    glass: selection?.glass ?? null,
    alcohol: selection?.alcohol ?? null,
  };

  if (isSameSelection(normalized, DEFAULT_SELECTION)) {
    return {};
  }

  const query = {};
  for (const group of EXPLORE_GROUPS) {
    if (normalized[group]) {
      query[QUERY_KEYS[group]] = normalized[group];
    }
  }

  return query;
}

export function pickExploreQuery(query) {
  const picked = {};

  for (const group of EXPLORE_GROUPS) {
    const key = QUERY_KEYS[group];
    const value = query?.[key];

    if (typeof value === "string" && value.length > 0) {
      picked[key] = value;
    }
  }

  return picked;
}

export function intersectCocktails(lists) {
  if (!Array.isArray(lists) || lists.length === 0) {
    return [];
  }

  // Copy before sorting so the caller's array is not mutated.
  const sorted = [...lists].sort((a, b) => a.length - b.length);
  let matched = sorted[0];

  for (const list of sorted.slice(1)) {
    const ids = new Set(list.map((drink) => drink.idDrink));
    matched = matched.filter((drink) => ids.has(drink.idDrink));
  }

  return matched;
}
