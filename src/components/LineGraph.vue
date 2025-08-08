<script setup>
import { onMounted, ref, computed, watch } from 'vue'
import axios from 'axios'
import { use } from 'echarts/core'
import VChart from 'vue-echarts'
import { useStore } from 'vuex/dist/vuex.cjs.js';
import {
  LineChart
} from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

use([
  LineChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  CanvasRenderer
])

const store = useStore();
const selectedEquipment = computed(() => store.state.selectedEquipment)

const dados = ref([])

const fetchDados = async () => {
  try {
    const res = await axios
    .get('http://45.93.100.195:7005/dados')
    //.get('http://localhost:7005/dados')
    dados.value = res.data
    .filter(d => d.equipamento === selectedEquipment.value)
  } catch (err) {
    console.error('Erro ao buscar dados:', err)
  }
}


const option = computed(() => {
  return {
    xAxis: {
      type: 'category',
      data: dados.value.map(item =>
        new Date(item.dataHora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      ),
      name: 'Tempo (T)',
    },
    yAxis: {
      type: 'value',
      name: 'Vazão (Q)',
    },
    tooltip: {
      trigger: 'axis'
    },
    series: [
      {
        data: dados.value.map(item => item.vazao),
        type: 'line',
        smooth: true,
        lineStyle: {
          color: 'blue'
        },
        symbol: 'circle',
        symbolSize: 6,
      }
    ]
  }
})

watch(selectedEquipment, () =>{
  fetchDados();
})

onMounted(() => {
  fetchDados()
})
</script>

<template>
  <h1>Vazão/Tempo - {{selectedEquipment}}</h1>
  <v-chart :option="option" class="chart" autoresize />
</template>

<style scoped>
.chart {
  height: 400px;
  width: 100%;
}
</style>
