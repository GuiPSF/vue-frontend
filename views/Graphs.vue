<script setup>
import Gauge from '../src/components/Gauge.vue';
import LineGraph from '../src/components/LineGraph.vue';


</script>

<template>
  <div class="container">
    <Gauge />
    <hr>
    <LineGraph />
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  min-height: 500px;
  display: block;
  padding: 40px;
}
</style>
