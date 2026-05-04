<script setup lang="ts">

import {ref} from 'vue'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import type {ExchangeData} from "~/types/exchange_data";
import {chartTime} from "~/utils/helper";

const props = defineProps<{
  exchangeData: ExchangeData[],
  title: String,
  days: number
}>()


use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
])
const option = ref({
  title: {
    text: props.title,
    left: 'center',
  },
  tooltip: {
    trigger: 'axis',
    formatter: '{a} <br/>{b} : {c}',
  },
  legend: {
    data: [props.title],
    left: 'left',
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: props.exchangeData.map(function (element){
      return chartTime(element.created_at, props.days);
    }),
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      name: props.title,
      type: 'line',
      data: props.exchangeData.map(function (element){
        return element.current?.slice(0, -1) ?? "";
      }),
    },

  ],
});


</script>

<template>

  <div class="mx-4">
    <client-only>
      <VChart class="h-[30rem]" :option="option" />
    </client-only>
  </div>

</template>

<style scoped>

</style>