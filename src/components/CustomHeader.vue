<template>
  <header
    ref="headerRef"
    class="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-md"
  >
    <nav
      class="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
    >
      <RouterLink
        :to="{ name: 'home' }"
        class="flex items-center gap-2.5 font-display text-lg font-bold tracking-wide text-white"
        @click="isOpen = false"
      >
        <img
          src="@/assets/logo.svg"
          alt=""
          class="h-8 w-8 rounded-lg"
          width="32"
          height="32"
        />
        Mixora
      </RouterLink>

      <button
        ref="toggleRef"
        type="button"
        class="relative rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
        :aria-expanded="isOpen"
        aria-controls="mobile-nav"
        :aria-label="isOpen ? 'Close navigation' : 'Open navigation'"
        @click="isOpen = !isOpen"
      >
        <svg
          v-if="isOpen"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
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
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      </button>

      <ul class="hidden items-center gap-8 text-sm font-medium md:flex">
        <li>
          <RouterLink
            :to="{ name: 'home' }"
            class="text-white/80 transition hover:text-amber-400 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
          >
            Home
          </RouterLink>
        </li>
        <li>
          <RouterLink
            :to="{ name: 'favorites' }"
            class="inline-flex items-center gap-1.5 text-white/80 transition hover:text-amber-400 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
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
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
            Favorites
            <span
              v-if="count > 0"
              class="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-gray-950"
            >
              {{ count }}
            </span>
          </RouterLink>
        </li>
        <li>
          <RouterLink
            :to="{ name: 'explore' }"
            class="inline-flex items-center gap-1.5 text-white/80 transition hover:text-amber-400 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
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
              <circle cx="12" cy="12" r="10" />
              <polygon
                points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
              />
            </svg>
            Explore
          </RouterLink>
        </li>
        <li>
          <RouterLink
            :to="{ name: 'about' }"
            class="text-white/80 transition hover:text-amber-400 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
          >
            About
          </RouterLink>
        </li>
      </ul>
    </nav>

    <ul
      v-show="isOpen"
      id="mobile-nav"
      class="relative space-y-1 border-t border-white/10 px-4 py-3 text-sm font-medium md:hidden"
    >
      <li>
        <RouterLink
          :to="{ name: 'home' }"
          class="block rounded-lg px-3 py-2 text-white/80 transition hover:bg-white/10 hover:text-amber-400 aria-[current=page]:bg-white/10 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
          @click="isOpen = false"
        >
          Home
        </RouterLink>
      </li>
      <li>
        <RouterLink
          :to="{ name: 'favorites' }"
          class="flex items-center gap-2 rounded-lg px-3 py-2 text-white/80 transition hover:bg-white/10 hover:text-amber-400 aria-[current=page]:bg-white/10 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
          @click="isOpen = false"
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
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            />
          </svg>
          Favorites
          <span
            v-if="count > 0"
            class="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-gray-950"
          >
            {{ count }}
          </span>
        </RouterLink>
      </li>
      <li>
        <RouterLink
          :to="{ name: 'explore' }"
          class="flex items-center gap-2 rounded-lg px-3 py-2 text-white/80 transition hover:bg-white/10 hover:text-amber-400 aria-[current=page]:bg-white/10 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
          @click="isOpen = false"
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
            <circle cx="12" cy="12" r="10" />
            <polygon
              points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
            />
          </svg>
          Explore
        </RouterLink>
      </li>
      <li>
        <RouterLink
          :to="{ name: 'about' }"
          class="block rounded-lg px-3 py-2 text-white/80 transition hover:bg-white/10 hover:text-amber-400 aria-[current=page]:bg-white/10 aria-[current=page]:font-semibold aria-[current=page]:text-amber-400"
          @click="isOpen = false"
        >
          About
        </RouterLink>
      </li>
    </ul>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useFavorites } from "@/composables/useFavorites";

const route = useRoute();
const { favorites } = useFavorites();

const count = computed(() => favorites.value.length);

const isOpen = ref(false);
const headerRef = ref(null);
const toggleRef = ref(null);

const closeOnEscape = (event) => {
  if (event.key === "Escape" && isOpen.value) {
    isOpen.value = false;
    toggleRef.value?.focus();
  }
};

const closeOnPointerDown = (event) => {
  if (isOpen.value && !headerRef.value?.contains(event.target)) {
    isOpen.value = false;
  }
};

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false;
  },
);

onMounted(() => {
  window.addEventListener("keydown", closeOnEscape);
  document.addEventListener("pointerdown", closeOnPointerDown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", closeOnEscape);
  document.removeEventListener("pointerdown", closeOnPointerDown);
});
</script>
