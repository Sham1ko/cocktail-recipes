import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import "@fontsource-variable/outfit";
import "@fontsource-variable/playfair-display";

import "./assets/main.css";

const app = createApp(App);

app.use(router);

app.mount("#app");
