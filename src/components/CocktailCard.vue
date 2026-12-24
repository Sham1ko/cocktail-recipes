<template>
  <article
    class="group relative block overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-lg shadow-black/30 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/15"
  >
    <img
      v-if="drink.strDrinkThumb"
      :src="drink.strDrinkThumb"
      alt=""
      loading="lazy"
      class="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
    />
    <div
      v-else
      class="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-amber-400/25 via-white/10 to-emerald-500/20 text-white/50"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="h-12 w-12"
        aria-hidden="true"
      >
        <path d="M8 22h8" />
        <path d="M12 11v11" />
        <path d="m19 3-7 8-7-8Z" />
      </svg>
    </div>
    <div class="p-4">
      <h2 class="truncate font-display text-lg font-semibold text-white">
        <RouterLink
          :to="{ name: 'details', params: { id: drink.idDrink } }"
          class="rounded-sm decoration-amber-400 underline-offset-4 after:absolute after:inset-0 focus-visible:underline focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
        >
          {{ drink.strDrink }}
        </RouterLink>
      </h2>
    </div>
    <FavoriteButton :drink="drink" />
  </article>
</template>

<script setup>
import FavoriteButton from "@/components/FavoriteButton.vue";

defineProps({
  drink: { type: Object, required: true },
});
</script>
