# Mixora

Mixora is a Vue 3 web app for finding cocktail recipes: search by name, roll a random drink, or browse by category, glass, and alcohol type. Try it at [sham1ko.github.io/cocktail-recipes](https://sham1ko.github.io/cocktail-recipes/).

## Features

- Search cocktails by name.
- Roll a random drink.
- Explore by category, glass, or alcohol type, with filters stored in the shareable URL query.
- Save favorites in `localStorage`, synced across tabs.
- Read full recipes with ingredients and instructions.
- Accessible loading, error, and empty states.

## Tech stack

- [Vue 3](https://vuejs.org/) with [Vue Router](https://router.vuejs.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Self-hosted variable fonts via Fontsource: Outfit and Playfair Display
- Recipe data from [TheCocktailDB](https://www.thecocktaildb.com/)

## Getting started

You need Node.js 22.13 or newer (LTS releases 22, 24, or 26+).

```bash
npm install
npm run dev
```

Build for production and preview the build locally:

```bash
npm run build
npm run preview
```

## Checks

```bash
npm run lint
npm run test
npm run format:check
```

## Project structure

```text
src/
  api/          TheCocktailDB client
  assets/       styles and images
  components/   shared UI components
  composables/  data and state composables
  router/       route definitions
  utils/        helper functions
  views/        page components
```

## Notes

- Recipe data comes from [TheCocktailDB](https://www.thecocktaildb.com/).
- Favorites live in browser `localStorage` only. The app has no accounts and no backend.

## Credits

Created by [@sham1ko](https://github.com/sham1ko). Source code is at [github.com/sham1ko/cocktail-recipes](https://github.com/sham1ko/cocktail-recipes).
