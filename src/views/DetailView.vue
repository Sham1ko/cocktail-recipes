<template>
  <main
    class="flex w-full grow flex-col items-center justify-center px-4 pb-16 pt-28"
  >
    <div class="mb-5 w-full max-w-4xl">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:border-amber-400/40 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        @click="goBack"
      >
        <svg
          class="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
        Back
      </button>
    </div>

    <Transition name="fade" mode="out-in">
      <div
        v-if="isLoading"
        key="skeleton"
        class="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-xl shadow-black/30 backdrop-blur-md md:grid-cols-2"
        role="status"
      >
        <span class="sr-only">Loading...</span>
        <div class="flex items-center justify-center p-6">
          <div
            class="aspect-square w-full max-w-md animate-pulse rounded-xl bg-white/10"
          ></div>
        </div>
        <div class="p-6 text-left">
          <div
            class="mb-5 h-8 w-2/3 animate-pulse rounded-lg bg-white/10"
          ></div>
          <div class="mb-6 space-y-2">
            <div class="h-4 w-40 animate-pulse rounded bg-white/10"></div>
            <div
              class="h-4 w-32 animate-pulse rounded bg-white/10 [animation-delay:120ms]"
            ></div>
            <div
              class="h-4 w-36 animate-pulse rounded bg-white/10 [animation-delay:240ms]"
            ></div>
          </div>
          <div class="mb-3 h-5 w-36 animate-pulse rounded bg-white/10"></div>
          <div class="mb-6 space-y-2">
            <div class="h-4 w-full animate-pulse rounded bg-white/10"></div>
            <div
              class="h-4 w-11/12 animate-pulse rounded bg-white/10 [animation-delay:120ms]"
            ></div>
            <div
              class="h-4 w-4/5 animate-pulse rounded bg-white/10 [animation-delay:240ms]"
            ></div>
          </div>
          <div class="mb-3 h-5 w-40 animate-pulse rounded bg-white/10"></div>
          <div class="space-y-2">
            <div class="h-4 w-full animate-pulse rounded bg-white/10"></div>
            <div
              class="h-4 w-10/12 animate-pulse rounded bg-white/10 [animation-delay:120ms]"
            ></div>
          </div>
        </div>
      </div>

      <div
        v-else-if="errorMessage"
        key="error"
        class="flex max-w-xl flex-wrap items-center gap-3 rounded-xl border border-red-400/30 bg-red-500/20 px-4 py-3 text-red-100 backdrop-blur"
        role="alert"
      >
        <span>{{ errorMessage }}</span>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          @click="retry"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          Retry
        </button>
      </div>

      <div
        v-else-if="drink"
        key="panel"
        class="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-xl shadow-black/30 backdrop-blur-md md:grid-cols-2"
      >
        <div class="flex items-center justify-center p-6">
          <img
            :src="drink.strDrinkThumb"
            :alt="drink.strDrink"
            class="aspect-square w-full max-w-md rounded-xl border border-white/15 object-cover"
          />
        </div>

        <div class="p-6 text-left text-white/90">
          <div class="mb-4 flex items-start justify-between gap-3">
            <h1 class="font-display text-3xl font-bold text-white">
              {{ drink.strDrink }}
            </h1>
            <FavoriteButton :drink="drink" :floating="false" />
          </div>

          <dl class="mb-5 space-y-1 text-sm">
            <div>
              <dt class="inline font-semibold text-white">Category:</dt>
              <dd class="inline text-white/80">{{ drink.strCategory }}</dd>
            </div>
            <div>
              <dt class="inline font-semibold text-white">Type:</dt>
              <dd class="inline text-white/80">{{ drink.strAlcoholic }}</dd>
            </div>
            <div>
              <dt class="inline font-semibold text-white">Glass type:</dt>
              <dd class="inline text-white/80">{{ drink.strGlass }}</dd>
            </div>
          </dl>

          <h2 class="mb-2 font-semibold text-white">Ingredients</h2>
          <ul class="mb-5 space-y-1 text-sm text-white/85">
            <li v-for="(ingredient, index) in ingredients" :key="index">
              <span class="text-amber-400" aria-hidden="true">•</span>
              {{ ingredient.name }}
              <span v-if="ingredient.measure" class="text-white/60">
                {{ ingredient.measure }}
              </span>
            </li>
          </ul>

          <h2 class="mb-2 font-semibold text-white">Instructions</h2>
          <p class="text-sm leading-relaxed text-white/80">
            {{ drink.strInstructions }}
          </p>

          <div
            v-if="drink.strImageSource || drink.strImageAttribution"
            class="mt-5 border-t border-white/15 pt-3 text-xs text-white/60"
          >
            <p v-if="drink.strImageSource">
              Image source:
              <a
                :href="drink.strImageSource"
                target="_blank"
                rel="noopener noreferrer"
                class="text-amber-300 underline underline-offset-2 hover:text-amber-200"
                >{{ drink.strImageSource }}</a
              >
            </p>
            <p v-if="drink.strImageAttribution">
              Attribution: {{ drink.strImageAttribution }}
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </main>
</template>

<script setup>
import { computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCocktail } from "@/composables/useCocktail";
import FavoriteButton from "@/components/FavoriteButton.vue";

const route = useRoute();
const router = useRouter();
const { drink, isLoading, errorMessage, load } = useCocktail();

function goBack() {
  if (window.history.state?.back) {
    router.back();
  } else {
    router.replace({ name: "home" });
  }
}

const ingredients = computed(() => {
  if (!drink.value) return [];
  const list = [];

  for (let i = 1; i <= 15; i++) {
    const name = String(drink.value[`strIngredient${i}`] ?? "").trim();
    const measure = String(drink.value[`strMeasure${i}`] ?? "").trim();
    if (name) {
      list.push({ name, measure });
    }
  }

  return list;
});

async function loadDetails(id) {
  const loaded = await load(id);
  if (loaded && String(route.params.id) === String(id)) {
    document.title = `${loaded.strDrink} - Mixora`;
  }
  return loaded;
}

function retry() {
  void loadDetails(route.params.id);
}

watch(
  () => route.params.id,
  (id) => {
    void loadDetails(id);
  },
  { immediate: true },
);
</script>

<style scoped>
.fade-enter-active {
  transition: opacity 0.25s ease;
}

.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
