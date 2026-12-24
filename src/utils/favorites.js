export const FAVORITES_STORAGE_KEY = "cocktail-recipes:favorites-v1";

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function isValidFavorite(entry) {
  return Boolean(
    entry &&
    typeof entry === "object" &&
    !Array.isArray(entry) &&
    isNonEmptyString(entry.idDrink) &&
    isNonEmptyString(entry.strDrink),
  );
}

export function toFavoriteSnapshot(drink) {
  return {
    idDrink: drink.idDrink,
    strDrink: drink.strDrink,
    strDrinkThumb: drink.strDrinkThumb,
  };
}

export function parseFavorites(raw) {
  if (raw === null || raw === undefined || raw === "") return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const result = [];
    const seen = new Set();

    for (const entry of parsed) {
      if (!isValidFavorite(entry)) continue;
      const id = entry.idDrink.trim();
      if (seen.has(id)) continue;
      seen.add(id);
      result.push({ ...entry, idDrink: id });
    }

    return result;
  } catch {
    return [];
  }
}
