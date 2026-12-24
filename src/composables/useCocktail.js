import { ref } from "vue";
import { getCocktailById } from "@/api/cocktailDb";

export function useCocktail() {
  const drink = ref(null);
  const isLoading = ref(false);
  const errorMessage = ref("");
  let requestSeq = 0;

  async function load(id) {
    const seq = ++requestSeq;
    isLoading.value = true;
    errorMessage.value = "";

    try {
      const result = await getCocktailById(id);

      if (seq !== requestSeq) return null;

      if (!result) {
        drink.value = null;
        errorMessage.value = "Cocktail not found.";
        return null;
      }

      drink.value = result;
      return result;
    } catch {
      if (seq !== requestSeq) return null;

      drink.value = null;
      errorMessage.value =
        "Failed to load cocktail details. Please try again later.";
      return null;
    } finally {
      if (seq === requestSeq) {
        isLoading.value = false;
      }
    }
  }

  return { drink, isLoading, errorMessage, load };
}
