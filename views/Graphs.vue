<script setup>
import Gauge from '../src/components/Gauge.vue';
import LineGraph from '../src/components/LineGraph.vue';
import { computed } from 'vue';
import SelectionDrop from '../src/components/SelectionDrop.vue';
import { useStore } from 'vuex/dist/vuex.cjs.js';

const store = useStore();

const selectedEquipment = computed(() => store.state.selectedEquipment ?? '-')


</script>

<template>
  <div class="container">
    <SelectionDrop />
    <div v-if="selectedEquipment !== '-'">
      <Gauge />
      <hr>
      <LineGraph :selected-equipment="selectedEquipment"/>
    </div>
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
