import { createApp } from "vue";
import App from "./App.vue";
import "./index.css";
import "animate.css";
import router from "./router/router.js";
import { createPinia } from "pinia";

const pinia = createPinia();

createApp(App).use(router).use(pinia).mount("#app");
