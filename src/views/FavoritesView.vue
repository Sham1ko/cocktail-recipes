<template>
  <main class="flex w-full grow flex-col items-center px-4 pb-16 pt-28">
    <div v-if="favorites.length" class="mb-8 text-center">
      <h1
        class="font-display text-4xl font-bold tracking-wide text-white drop-shadow-lg sm:text-5xl"
      >
        Your Favorites
      </h1>
      <p class="mt-2 text-white/70">
        {{ count }}
        {{ count === 1 ? "cocktail" : "cocktails" }} saved for later
      </p>
    </div>

    <div
      v-if="favorites.length"
      class="grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <CocktailCard
        v-for="item in favorites"
        :key="item.idDrink"
        :drink="item"
      />
    </div>

    <div
      v-else
      class="w-full max-w-xl rounded-2xl border border-white/15 bg-white/10 p-10 text-center shadow-xl shadow-black/30 backdrop-blur-md"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="mx-auto mb-4 h-16 w-16 text-white/25"
        aria-hidden="true"
      >
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        />
      </svg>
      <h1
        class="font-display mb-2 text-2xl font-bold tracking-wide text-white sm:text-3xl"
      >
        No favorites yet
      </h1>
      <p class="mb-6 text-white/70">
        Tap the heart on any cocktail to keep it here for your next mix.
      </p>
      <button
        type="button"
        class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        @click="router.push({ name: 'home' })"
      >
        <svg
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
        Find cocktails
      </button>
    </div>
  </main>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import CocktailCard from "@/components/CocktailCard.vue";
import { useFavorites } from "@/composables/useFavorites";

const router = useRouter();
const { favorites } = useFavorites();

const count = computed(() => favorites.value.length);
</script>
