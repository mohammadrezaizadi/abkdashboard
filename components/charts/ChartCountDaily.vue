<script setup lang="ts">
import {ref, onMounted, defineProps} from 'vue'
import { LineChart } from 'echarts/charts'
import moment from "jalali-moment"
const { database } = useAppwrite()

const props = defineProps(['title', 'collection', 'color', 'useUpdatedAt'])

import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import {Query} from 'appwrite'
// ECharts Setup
use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
])

const option = ref({
  color: props.color ?? '#000000',
  textStyle: {
    fontFamily: 'IRANSansWeb',
  },
  title: {
    text: `${props?.title}`,
    left: 'center',
  },
  tooltip: {
    trigger: 'axis',
    formatter: '{a} <br/>{b} : {c}',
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
    data: [],
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      name: "تعداد",
      type: 'line',
      data: [],
    },
  ],
})


const items = [{
  days: 30,
  name: '30 روز'
},
  {
    days: 60,
    name: '60 روز'
  },
  {
    days: 90,
    name: 'سه ماه'
  },
  {
    days: 180,
    name: 'شش ماه'
  },

  {
    days: 365,
    name: 'یک سال'
  },
]

const selected = ref<number>(items[0].days)
const loading = ref<boolean>(true)
const keyNameForQuery = ref<string>(props.useUpdatedAt === true ? 'updated_at' : 'created_at')



const fetchData = async () => {
  loading.value = true;
  option.value.xAxis.data = []
  option.value.series[0].data = []
  const today = new Date()
  const startDate = new Date(today.setDate(today.getDate() - selected.value)).toISOString()

  try {
    const response = await database.listDocuments("main", props?.collection, [
      Query.select([keyNameForQuery.value, "$id"]),
      Query.orderAsc(keyNameForQuery.value),
      Query.limit(10000),
      Query.greaterThanEqual(keyNameForQuery.value, startDate),
    ]);

    let grouped = response.documents.reduce(
        (result:any, currentValue:any) => {
          (result[moment(currentValue[keyNameForQuery.value]).format("YYYY-MM-DD")] =
              result[moment(currentValue[keyNameForQuery.value]).format("YYYY-MM-DD")] || []).push(currentValue);
          return result;
        }, {});




    for(let i = selected.value; i >= 0; i--){

      const jDay = moment();
      jDay.locale('fa');
      jDay.format('YY-MM-DD');
      jDay.subtract(i, "days")
      const day = moment();
      day.format('YYYY-MM-DD');
      day.subtract(i, "days")

      option.value.xAxis.data.push(jDay.format("YYYY-MM-DD").toString() as never)

      if(grouped.hasOwnProperty(day.format("YYYY-MM-DD").toString())){
        option.value.series[0].data.push(grouped[day.format("YYYY-MM-DD").toString()].length as never)
      }else{
        option.value.series[0].data.push(0 as never)
      }
    }

    loading.value = false;
  } catch (error) {
    console.error('Error fetching data:', error)
    loading.value = false;
  }
}

onMounted(async () => {
  await fetchData()
})


const changeSelected = async () => {
  await fetchData()
}





</script>

<template>

  <UCard>
    <div v-if="!loading">
      <div class="flex justify-end -mb-6">
        <USelectMenu
            v-model="selected"
            :options="items"
            @change="changeSelected"
            size="xs"
            placeholder="بازه را انتخاب کنید"
            value-attribute="days"
            option-attribute="name"
            class="z-20"
        />
      </div>

      <client-only>
        <VChart class="h-[12rem]" :option="option" />
      </client-only>


    </div>

    <div v-else>
      <USkeleton class="h-[12rem] w-full"/>
    </div>
  </UCard>
</template>

<style scoped>
</style>
