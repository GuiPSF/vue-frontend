import { createRouter, createWebHashHistory } from "vue-router";
import GenerateValue from "../views/GenerateValue.vue";
import Graphs from "../views/Graphs.vue";

const routes = [
  {
    path: "/",
    name: "GenerateValue",
    component: GenerateValue,
  },
  {
    path: "/graphs",
    name: "Graphs",
    component: Graphs,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
