<script setup>

import { ref } from 'vue';
import { useStore } from 'vuex/dist/vuex.cjs.js';

const store = useStore();
const selectedEquipment = ref('-')

function setSelectedEquipment() {
    store.dispatch("setSelectedEquipment", selectedEquipment);
}

</script>

<template>
    <div>
      <h4>Selecione a bomba</h4>
        <select @change="setSelectedEquipment" v-model="selectedEquipment">
            <option :hidden="selectedEquipment" selected value='-'>-</option>
            <option value="BOMBA_1">Bomba 1</option>
            <option class="even" value="BOMBA_2">Bomba 2</option>
            <option value="BOMBA_3">Bomba 3</option>
        </select>
      </div>
</template>

<style scoped>
select {
    border-radius: 10px;
}
.even{
    background-color: #5c5c5c;
}
</style>