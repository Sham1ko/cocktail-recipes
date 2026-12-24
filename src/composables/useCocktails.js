import { ref } from "vue";
import { searchCocktails } from "@/api/cocktailDb";

const drinks = ref([]);
const isLoading = ref(false);
const errorMessage = ref("");
const hasSearched = ref(false);

let requestSeq = 0;

export function useCocktails() {
  async function search(query) {
    const trimmed = query.trim();
    if (!trimmed) return false;

    hasSearched.value = true;
    errorMessage.value = "";
    isLoading.value = true;

    const seq = ++requestSeq;

    try {
      const results = await searchCocktails(trimmed);
      if (seq === requestSeq) {
        drinks.value = results;
      }
    } catch {
      if (seq === requestSeq) {
        drinks.value = [];
        errorMessage.value =
          "Something went wrong while searching. Please try again later.";
      }
    } finally {
      if (seq === requestSeq) {
        isLoading.value = false;
      }
    }

    return true;
  }

  function reset() {
    requestSeq += 1;
    isLoading.value = false;
    drinks.value = [];
    errorMessage.value = "";
    hasSearched.value = false;
  }

  return { drinks, isLoading, errorMessage, hasSearched, search, reset };
}
