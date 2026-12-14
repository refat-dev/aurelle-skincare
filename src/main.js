/** App bootstrap: fonts, styles, Pinia, router, motion directives. */
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./styles/main.scss";
import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import { installMotion } from "./motion";

createApp(App).use(createPinia()).use(router).use(installMotion).mount("#app");
