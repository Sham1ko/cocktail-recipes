<script setup>
import CustomHeader from "@/components/CustomHeader.vue";
</script>

<template>
  <div class="flex min-h-full flex-col">
    <div class="page-background" aria-hidden="true"></div>
    <CustomHeader />
    <div class="relative z-10 flex grow flex-col">
      <RouterView />
    </div>
  </div>
</template>

<style>
html,
body,
#app {
  height: 100%;
  margin: 0;
}
</style>
