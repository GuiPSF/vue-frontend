<script setup>

import { useStore } from 'vuex/dist/vuex.cjs.js';
import { ref } from 'vue';
import SelectionDrop from '../src/components/SelectionDrop.vue';
import { computed } from 'vue';

const store = useStore();
const showSucessMessage = ref(false)
var selectedEquipment = '-'
selectedEquipment = computed(() => store.state.selectedEquipment);

function adicionarValor() {
    console.log(selectedEquipment)
    store.dispatch('generateValue', selectedEquipment.value);
}

</script>

<template>
    <div class="container">
        <SelectionDrop />
        <button @click="() => { adicionarValor(); selectedEquipment === '-' ? showSucessMessage = false : showSucessMessage = true }">Gerar novo valor</button>
        <div v-if="showSucessMessage" class="sucess">
            <h4>Novo dado adicionado com sucesso na {{ selectedEquipment }}</h4>
        </div>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
button {
    margin-top: 3rem;
}
.sucess{
    margin-top: 5px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40%;
    background-color: rgb(0, 172, 0);
    height: 2rem;
    opacity: 80%;
}
</style>