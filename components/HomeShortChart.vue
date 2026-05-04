<script setup lang="ts">
import {exchangeRepository} from "~/repository/exchange_repository";
import type {Exchange} from "~/types/exchange";
import moment from 'jalali-moment';
import {ref} from "vue";

const { functions, database } = useAppwrite()

const exchangeRepo = exchangeRepository(functions, database)
const fetchLoading = ref(true)
const exchange = ref<Exchange|null>(null)


async function fetchData() {
  fetchLoading.value = true
  exchange.value = await exchangeRepo.first()
  fetchLoading.value = false
}

 let isUp = () => {

  if(exchange.value?.usd?.changePercent){
    return Array.of(exchange.value!.usd!.changePercent!)[0] == "+"
  }

  return  null;
}


onMounted( async () => {
  await fetchData()
})


</script>

<template>
  <div class="grid grid-cols-12 md:mt-16 mt-4 md:mb-0 mb-4">


    <UCard v-if="fetchLoading" class="md:col-span-6 col-span-12 md:col-start-4 rounded-2xl md:mx-0 mx-4">
      <div class="flex">
        <div class="basis-1/2 flex flex-col items-center justify-center">
          <USkeleton class="h-4 w-20 mb-2" />
          <USkeleton class="h-4 w-20" />
        </div>
        <div class="basis-1/2 flex flex-col items-center justify-center">
          <USkeleton class="h-4 w-20 mb-2" />
          <USkeleton class="h-4 w-20" />
        </div>
      </div>
    </UCard>


    <UCard v-else class="md:col-span-6 col-span-12 md:col-start-4 rounded-2xl md:mx-0 mx-4">

      <div class="flex">
        <div class="basis-1/2 flex flex-col items-center justify-center">
          <span>{{moment(Date.now()).locale('fa').format('dddd')}}</span>
          <span>{{moment(Date.now()).locale('fa').format('D MMMM YYYY')}}</span>
        </div>

        <div class="basis-1/2 flex flex-col items-center justify-center">
          <span>قیمت دلار</span>
          <div v-if="exchange?.usd?.current" class="flex items-center">
            <UIcon v-if="isUp() !== null" :name="isUp() === true ? `mynaui:chevron-up`: `mynaui:chevron-down`" :class="{'text-red-500': isUp() === false, 'text-green-500': isUp() === true}"/>
            <span :class="{'text-red-500': isUp() === false, 'text-green-500': isUp() === true}">{{ (+exchange!.usd!.current!.slice(0, -1)).toLocaleString('en-US') }}</span>
            <div class="mr-1"> تومان</div>
          </div>
        </div>
      </div>

    </UCard>
  </div>
</template>

<style scoped>

</style>