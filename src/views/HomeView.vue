<template>
  <main
    class="flex w-full grow flex-col items-center justify-center px-4 pb-16 pt-28 text-center"
  >
    <h1
      class="font-display mb-2 text-4xl font-bold tracking-wide text-white drop-shadow-lg sm:text-5xl"
    >
      Search Cocktail
    </h1>
    <p class="mb-8 text-white/70">
      Find your favorite drink or let luck choose for you.
    </p>

    <form
      class="flex w-full max-w-xl flex-col gap-2 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-md sm:flex-row"
      @submit.prevent="getData"
    >
      <div class="relative w-full sm:w-auto sm:flex-1">
        <label for="cocktail-search" class="sr-only">Cocktail name</label>
        <input
          id="cocktail-search"
          v-model="nameCocktail"
          type="text"
          placeholder="Enter a cocktail name..."
          autocomplete="off"
          enterkeyhint="search"
          :aria-invalid="inputError ? 'true' : undefined"
          :aria-describedby="inputError ? 'search-error' : undefined"
          class="w-full rounded-xl bg-white/95 px-4 py-3 pr-11 text-gray-900 placeholder-gray-500 outline-none transition focus:ring-2 focus:ring-amber-400"
          @input="inputError = ''"
        />
        <button
          v-if="nameCocktail || hasSearched"
          type="button"
          class="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition hover:bg-gray-300 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          aria-label="Clear search"
          @click="clearSearch"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
      <button
        type="submit"
        :disabled="isLoading || isRandomLoading"
        :aria-busy="isLoading"
        class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span
          v-if="isLoading"
          class="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
          aria-hidden="true"
        ></span>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-5 w-5"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        {{ isLoading ? "Searching..." : "Search" }}
      </button>
      <button
        type="button"
        :disabled="isLoading || isRandomLoading"
        :aria-busy="isRandomLoading"
        class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-400 px-5 py-3 font-semibold text-gray-950 transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50"
        @click="randomCocktail"
      >
        <span
          v-if="isRandomLoading"
          class="h-4 w-4 animate-spin rounded-full border-2 border-gray-950/30 border-t-gray-950"
          aria-hidden="true"
        ></span>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-5 w-5"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 8h.01" />
          <path d="M16 8h.01" />
          <path d="M12 12h.01" />
          <path d="M8 16h.01" />
          <path d="M16 16h.01" />
        </svg>
        Random
      </button>
    </form>

    <div
      v-if="inputError || errorMessage || randomError"
      id="search-error"
      class="mt-6 w-full max-w-xl rounded-xl border border-red-400/30 bg-red-500/20 px-4 py-3 text-red-100 backdrop-blur"
      role="alert"
    >
      {{ inputError || errorMessage || randomError }}
    </div>
    <div
      v-else-if="hasSearched && !isLoading && drinks.length === 0"
      class="mt-6 w-full max-w-xl rounded-xl border border-amber-400/30 bg-amber-500/15 px-4 py-3 text-amber-100 backdrop-blur"
      role="alert"
    >
      Nothing found. Try another cocktail name.
    </div>

    <div
      v-if="drinks.length > 0"
      class="mt-10 grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <CocktailCard v-for="item in drinks" :key="item.idDrink" :drink="item" />
    </div>
  </main>
</template>

<script setup>
import { onBeforeUnmount, ref } from "vue";
import { useRouter } from "vue-router";
import CocktailCard from "@/components/CocktailCard.vue";
import { getRandomCocktail } from "@/api/cocktailDb";
import { useCocktails } from "@/composables/useCocktails";

const router = useRouter();
const { drinks, isLoading, errorMessage, hasSearched, search, reset } =
  useCocktails();

const nameCocktail = ref("");
const inputError = ref("");
const randomError = ref("");
const isRandomLoading = ref(false);

let isDisposed = false;

onBeforeUnmount(() => {
  isDisposed = true;
});

async function getData() {
  if (isLoading.value || isRandomLoading.value) return;

  if (!nameCocktail.value.trim()) {
    inputError.value = "Enter a cocktail name first.";
    return;
  }

  inputError.value = "";
  randomError.value = "";
  await search(nameCocktail.value);
}

function clearSearch() {
  nameCocktail.value = "";
  inputError.value = "";
  randomError.value = "";
  reset();
}

async function randomCocktail() {
  if (isLoading.value || isRandomLoading.value) return;

  inputError.value = "";
  randomError.value = "";
  isRandomLoading.value = true;

  try {
    const randomDrink = await getRandomCocktail();
    if (isDisposed) return;
    if (!randomDrink) throw new Error("empty");
    reset();
    router.push({ name: "details", params: { id: randomDrink.idDrink } });
  } catch {
    if (!isDisposed) {
      randomError.value = "Could not pick a random cocktail. Please try again.";
    }
  } finally {
    if (!isDisposed) isRandomLoading.value = false;
  }
}
</script>
