import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "../router";
import store from "../store";
import VueECharts from "./plugins/echarts";

const app = createApp(App);
app.use(router);
app.use(store);
app.component("v-chart", VueECharts);

app.mount("#app");
