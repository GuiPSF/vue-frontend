<script setup>
import { onMounted, ref, computed } from 'vue'
import axios from 'axios'
import { use } from 'echarts/core'
import VChart from 'vue-echarts'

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

const {selectedEquipment} = defineProps(['selectedEquipment'])

const dados = ref([])

const fetchDados = async () => {
  try {
    const res = await axios.get('http://localhost:7005/dados')
    console.log(res.data)
    dados.value = res.data
    .filter(d => d.equipamento === selectedEquipment)
  } catch (err) {
    console.error('Erro ao buscar dados:', err)
  }
}

const filteredData = computed(() => {
  dados.value
})

const option = computed(() => {
  return {
    xAxis: {
      type: 'category',
      data: dados.value.map(item =>
        new Date(item.dataHora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      ),
      name: 'Tempo',
    },
    yAxis: {
      type: 'value',
      name: 'Vazão',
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

onMounted(fetchDados)
</script>

<template>
  <v-chart :option="option" class="chart" autoresize />
</template>

<style scoped>
.chart {
  height: 400px;
  width: 100%;
}
</style>
