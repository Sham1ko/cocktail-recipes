import { ref } from "vue";
import {
  getAlcoholOptions,
  getCategoryOptions,
  getFilteredCocktails,
  getGlassOptions,
} from "@/api/cocktailDb";
import { effectiveSelection, intersectCocktails } from "@/utils/explore";

// Module-scope state: every component using useExplore() shares it,
// mirroring the pattern in useCocktails.js and useFavorites.js.
const options = ref({ category: [], glass: [], alcohol: [] });
const areOptionsLoading = ref(false);
const selected = ref({ category: null, glass: null, alcohol: null });
const results = ref([]);
const isLoading = ref(false);
const errorMessage = ref("");
const isTruncated = ref(false);

let optionsPromise = null;
let requestSeq = 0;

// The free TheCocktailDB key returns at most 100 drinks per filter request.
const FILTER_RESULT_LIMIT = 100;

// Fetches the three chip lists once per session; a failure clears the
// cached promise so the next attempt can retry.
function loadOptionsOnce() {
  if (!optionsPromise) {
    areOptionsLoading.value = true;
    optionsPromise = Promise.all([
      getCategoryOptions(),
      getGlassOptions(),
      getAlcoholOptions(),
    ])
      .then(([category, glass, alcohol]) => {
        options.value = { category, glass, alcohol };
      })
      .catch((error) => {
        optionsPromise = null;
        throw error;
      })
      .finally(() => {
        areOptionsLoading.value = false;
      });
  }
  return optionsPromise;
}

async function applySelection(nextSelection) {
  const selection = effectiveSelection(nextSelection);

  // Assigned synchronously so the UI reflects the choice immediately,
  // before the network round-trips finish.
  selected.value = selection;
  errorMessage.value = "";
  isTruncated.value = false;
  isLoading.value = true;

  const seq = ++requestSeq;
  const activeGroups = Object.keys(selection).filter(
    (group) => selection[group],
  );

  try {
    const lists = await Promise.all(
      activeGroups.map((group) =>
        getFilteredCocktails(group, selection[group]),
      ),
    );

    // A newer selection superseded this request; discard it.
    if (seq !== requestSeq) return;

    isTruncated.value = lists.some(
      (list) => list.length >= FILTER_RESULT_LIMIT,
    );
    results.value = intersectCocktails(lists);
  } catch {
    if (seq !== requestSeq) return;
    results.value = [];
    errorMessage.value =
      "Something went wrong while filtering. Please try again later.";
  } finally {
    if (seq === requestSeq) {
      isLoading.value = false;
    }
  }
}

export function useExplore() {
  return {
    options,
    areOptionsLoading,
    selected,
    results,
    isLoading,
    errorMessage,
    isTruncated,
    loadOptionsOnce,
    applySelection,
  };
}
