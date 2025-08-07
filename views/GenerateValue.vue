<script setup>

import { useStore } from 'vuex/dist/vuex.cjs.js';
import { ref } from 'vue';

const store = useStore();
const selectedEquipment = ref('BOMBA_1')
const showSucessMessage = ref(false)
const instantValue = store.instantValue;

function adicionarValor() {
    console.log(selectedEquipment)
    store.dispatch('generateValue', selectedEquipment.value);
}

</script>

<template>
    <div class="container">
        <div>
            <h4>Selecione a bomba desejada</h4>
            <select v-model="selectedEquipment">
                <option value="BOMBA_1">Bomba 1</option>
                <option value="BOMBA_2">Bomba 2</option>
                <option value="BOMBA_3">Bomba 3</option>
            </select>
        </div>
        <button @click="() => { adicionarValor(); showSucessMessage = true}">Gerar novo valor</button>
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