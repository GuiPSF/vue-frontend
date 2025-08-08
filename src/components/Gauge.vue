<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import VChart from 'vue-echarts';

const store = useStore();

const selectedEquipment = computed(() => store.state.selectedEquipment)
const bombas = computed(() => {
  const local = localStorage.getItem("instantValue2");
  return local ? JSON.parse(local) : [];
});

const valorAtual = computed(() => {
  const bomba = bombas.value.find(b => b.equipamento === selectedEquipment.value);
  return bomba ? bomba.vazao : 0;
});

const option = computed(() => ({
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      min: 0,
      max: 1000,
      progress: {
        show: true,
        width: 18
      },
      axisLine: {
        lineStyle: {
          width: 18
        }
      },
      axisTick: {
        show: false
      },
      splitLine: {  
        length: 15,
        lineStyle: {
          width: 2,
          color: '#999'
        }
      },
      axisLabel: {
        distance: 25,
        color: '#999',
        fontSize: 14
      },
      pointer: {
        show: false
      },
      title: {
        show: false
      },
      detail: {
        valueAnimation: true,
        fontSize: 40,
        offsetCenter: [0, '20%'],
        formatter: '{value}'
      },
      data: [
        {
          value: valorAtual.value
        }
      ],
      detail: {
        formatter: '{value} m³/h',
        fontSize: 30,
        color: '#999'
      },
    }
  ]
}));
</script>

<template>
    <h1>Vazão - {{ selectedEquipment }}</h1>
    <v-chart class="chart" :option="option" autoresize />
</template>

<style scoped>
.chart {
  height: 400px;
  width: 100%;
}
</style>
