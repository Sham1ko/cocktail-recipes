<template>
  <main
    class="flex w-full grow flex-col items-center justify-center px-4 pb-16 pt-28"
  >
    <div
      class="w-full max-w-xl rounded-2xl border border-white/15 bg-white/10 p-10 text-center shadow-xl shadow-black/30 backdrop-blur-md"
    >
      <p
        class="font-display text-7xl font-bold tracking-wide text-amber-400 drop-shadow-lg sm:text-8xl"
        aria-hidden="true"
      >
        404
      </p>
      <h1
        class="font-display mt-4 text-2xl font-bold tracking-wide text-white sm:text-3xl"
      >
        Page not found
      </h1>
      <p class="mt-3 mb-8 text-white/70">
        This page does not exist or may have been moved.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3">
        <RouterLink
          :to="{ name: 'home' }"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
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
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
            <path d="M9 21v-6h6v6" />
          </svg>
          Back to home
        </RouterLink>
        <RouterLink
          :to="{ name: 'explore' }"
          class="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 font-semibold text-white transition hover:border-amber-400/60 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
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
            <circle cx="12" cy="12" r="10" />
            <polygon
              points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
            />
          </svg>
          Explore drinks
        </RouterLink>
      </div>
    </div>
  </main>
</template>
