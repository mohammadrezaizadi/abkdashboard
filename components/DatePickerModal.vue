<script setup lang="ts">

import {ref, defineEmits} from "vue";
const emit = defineEmits(['completed']);
import moment from "jalali-moment";

const props = defineProps(['label', 'initValue'])

const isOpen = ref<boolean>(false)
const selectedDate = ref<String|undefined>(props.initValue)
const day = ref<String|undefined>(undefined)
const month = ref<String|undefined>(undefined)
const year = ref<String|undefined>(undefined)

const years = ref<String[]>([])
const months = ref<String[]>([
  "فرودرین",
  "ادریبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
])




const init = () => {

  let nowYear = moment(Date.now()).locale('fa').year();
  for(let index = nowYear; index >= nowYear-100; index--){
    years.value.push(index.toString());
  }

}


onMounted(() => {
  init()
})


const clickDayItem = (d:number) => {

  if(d < 10){
    day.value = `0${d}`;
  }else {
    day.value = d.toString()
  }
}


const clickMonthItem = (m:number) => {
  const mon = m+1;
  if(mon < 10){
    month.value = `0${mon}`;
  }else {
    month.value = mon.toString()
  }
}


const clickYearItem = (y:String) => {
  year.value = y
}


const clear = () => {
  year.value = undefined
  month.value = undefined
  day.value = undefined
  selectedDate.value = undefined
  emit('completed', selectedDate.value);
}

const submit = () => {
  selectedDate.value = `${year.value}/${month.value}/${day.value}`
  isOpen.value = false
  emit('completed', selectedDate.value);
}



const handleClick = () => {
  isOpen.value = !isOpen.value
}


const handleChange = (event:any) => {
  console.log(selectedDate.value)
  emit('completed',selectedDate.value);
}


</script>

<template>
  <div>

    <NuxtLink @click="handleClick">
      <UInput v-model="selectedDate" size="md" :placeholder="label" @change="handleChange"/>
    </NuxtLink>
    <UModal v-model="isOpen" dir="rtl">
      <UCard>
        <template #header>
          <h1>انتخاب تاریخ</h1>
        </template>
        <div class="p-4">

          <div v-if="!day && !month && !year" class="grid grid-cols-12 gap-4">

            <div v-for="item in 31" :key="item" @click="clickDayItem(item)"
                 class="col-span-2 flex justify-center items-center bg-gray-100 dark:bg-gray-800 py-2 rounded-xl cursor-pointer">
              {{item}}
            </div>

          </div>


          <div v-else-if="day && !month && !year" class="grid grid-cols-12 gap-4">

            <div v-for="(item, index) in months" :key="index" @click="clickMonthItem(index)"
                 class="col-span-4 flex justify-center items-center bg-gray-100 dark:bg-gray-800 py-2 rounded-xl cursor-pointer">
              {{item}}
            </div>

          </div>

          <div   v-else class="overflow-y-auto h-72">
            <div class="grid grid-cols-12 gap-4">

              <div v-for="(item, index) in years" :key="index" @click="clickYearItem(item)"
                   class="md:col-span-2 col-span-4 flex justify-center items-center bg-gray-100
                   dark:bg-gray-800 py-2 rounded-xl cursor-pointer"
                   :class="{'bg-primary-500 text-white': item == year}">
                {{item}}
              </div>
            </div>
          </div>



        </div>
        <template #footer>
          <div class="flex justify-between items-center">
            <div class="flex items-center">
              <UIcon name="hugeicons:delete-02" class="cursor-pointer text-xl" @click="clear"/>
              <span class="mr-2 text-sm">{{year ?? '--'}}/{{month ?? '--'}}/{{day ?? '--'}}</span>
            </div>
            <UButton @click="submit" :disabled="!day || !month || !year" size="md" class="h-10 w-24 flex justify-center" label="ثبت" />
          </div>
        </template>
      </UCard>
    </UModal>

  </div>
</template>

<style scoped>

</style>