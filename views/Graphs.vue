<script setup>
import Gauge from '../src/components/Gauge.vue';
import LineGraph from '../src/components/LineGraph.vue';
import { ref } from 'vue';

const selectedEquipment = ref('BOMBA_1')


</script>

<template>
  <div class="container">
    <Gauge />
    <hr>
    <h1>Vazão/tempo - {{selectedEquipment}}</h1>
        <div>
      <h4>Selecione a bomba desejada</h4>
        <select v-model="selectedEquipment">
            <option value="BOMBA_1">Bomba 1</option>
            <option value="BOMBA_2">Bomba 2</option>
            <option value="BOMBA_3">Bomba 3</option>
        </select>
      </div>
    <LineGraph :selected-equipment="selectedEquipment"/>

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
