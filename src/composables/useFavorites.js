import { computed, ref } from "vue";
import {
  FAVORITES_STORAGE_KEY,
  parseFavorites,
  toFavoriteSnapshot,
} from "@/utils/favorites";

function readStorage() {
  try {
    return parseFavorites(localStorage.getItem(FAVORITES_STORAGE_KEY));
  } catch {
    return [];
  }
}

function writeStorage(list) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Storage unavailable (e.g. private mode); keep working in memory.
  }
}

// Module-scope state: every component using useFavorites() shares one list,
// mirroring the pattern in useCocktails.js.
const favorites = ref(readStorage());

const favoriteIds = computed(
  () => new Set(favorites.value.map((item) => item.idDrink)),
);

function isFavorite(id) {
  return favoriteIds.value.has(id);
}

function toggleFavorite(drink) {
  if (!drink?.idDrink) return;

  const index = favorites.value.findIndex(
    (item) => item.idDrink === drink.idDrink,
  );

  if (index >= 0) {
    favorites.value.splice(index, 1);
  } else {
    favorites.value.unshift(toFavoriteSnapshot(drink));
  }

  writeStorage(favorites.value);
}

// Keep the shared list in sync with changes made in other browser tabs.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.storageArea && event.storageArea !== window.localStorage) return;
    if (event.key === FAVORITES_STORAGE_KEY || event.key === null) {
      favorites.value = parseFavorites(event.newValue);
    }
  });
}

export function useFavorites() {
  return { favorites, favoriteIds, isFavorite, toggleFavorite };
}
