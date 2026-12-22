import { createApp } from "vue";
import DemoApp from "./DemoApp.vue";
import VueFormElements from "./components/index";

const app = createApp(DemoApp);
app.config.globalProperties.$t = (key) => key;
app.use(VueFormElements);
app.mount("#app");
