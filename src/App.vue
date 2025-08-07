<script setup>

import { useStore } from 'vuex/dist/vuex.cjs.js';

const store = useStore();

store.dispatch('loadInstantValue')


</script>

<template>
  <div id="nav">
    <router-link to="/">Gerar Dados</router-link> -
    <router-link to="/graphs">Gráficos</router-link>
  </div>
  <router-view/>
</template>

<style scoped>
#nav {
  padding: 16px 0;
  position: fixed;
  z-index: 1;
  top: 0;
  left: 0;
  width: 100%;
  text-align: center;
  background-color: rgb(51, 51, 51);
  color: rgb(255, 255, 255);
}

#nav a {
  color: white;
  text-decoration: none;
}

#nav a.router-link-exact-active {
  color: #007bff;
}
</style>
