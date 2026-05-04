<script lang="ts" setup>

import {ref} from 'vue'
import {contractRepository} from "~/repository/contract_repository";
import type {Contract} from "~/types/contract";
import {timeToAgo} from "~/utils/helper";
import ContractStatusBadge from "~/components/contract/ContractStatusBadge.vue";


const route = useRoute()
const { functions, database } = useAppwrite()
const contractRepo = contractRepository(functions, database)

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})

useSeoMeta({
  titleTemplate: 'پنل مدیریت ابرخودرو - مبایعه نامه های من',
})

const filterSelectItems = [
  {
    label: "همه",
    slot: "all"
  },
  // {
  // label: 'ثبت شده توسط من',
  // slot: "my"
  // },
  // {
  // label: 'خریدار بوده‌ام',
  // slot: "buyer"
  // },
  // {
  // label: 'فروشنده بوده‌ام',
  // slot: "seller"
  // }
]


const offset = ref<number>(0)
const limit = ref<number>(15)
const page = ref<number>(1)
const total = ref<number>(0)
const querySearchText = ref<string|undefined>(undefined)
const querySearchCategory = ref<string>(filterSelectItems[0].slot)
const fetchLoading = ref(false)
const contracts = ref<Contract[]|null>(null)
const moreRef = ref(null)

function setSearchQueryParams() {
  if (route.query.search){
    querySearchText.value = route.query.search.toString()
  }

  if (route.query.category){
    querySearchCategory.value = route.query.category.toString()
  }
}




onMounted(() => {
  setSearchQueryParams()


  const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !fetchLoading.value) {
            loadMore()
          }
        })
      },
      { threshold: 1.0 }
  )


  setInterval(() => {
    if (moreRef.value) {
      observer.observe(moreRef.value)
    }
  }, 10)

})


async function fetchData() {

  if(page.value > 1){
    offset.value = (page.value * limit.value) - limit.value
  }else{
    offset.value = 0
  }

  fetchLoading.value = true

  const res = await contractRepo.index(offset.value, limit.value, querySearchText.value)

  console.log(res)
  if(res[0]){
    if(contracts.value){
      contracts.value.push(...res[0])
    }else{
      contracts.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (contracts.value?.length ?? 0)) || page.value == 1 && !contracts.value){

    await  fetchData()

  }

}





</script>

<template>
  <div class="">

    <AppBar class="md:hidden block" title="مبایعه‌نامه‌ها"/>

    <div class="md:pt-0 py-16 px-4">


      <div class="md:block hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'مبایعه نامه‌ها'}]"
        />
      </div>




      <form class="grid grid-cols-12 gap-4 mt-4">

        <UInput
            v-model="querySearchText"
            name="search"
            id="search"
            class="md:col-span-2 col-span-12"
            icon="i-heroicons-magnifying-glass-20-solid"
            size="md"
            color="gray"
            :trailing="false"
            placeholder="جستجو..."
        />


        <USelectMenu
            v-model="querySearchCategory"
            name="category"
            id="category"
            class="md:col-span-2 col-span-12"
            :options="filterSelectItems"
            placeholder="نوع فیلتر"
            value-attribute="slot"
            option-attribute="label"
            size="md"
            color="gray"
        />



        <UButton
            type="submit"
            class="md:col-span-2 col-span-12 flex justify-center h-9"
            color="blue"
            variant="outline"
            :loading="fetchLoading"
            label="جستجو" />


      </form>




      <div v-if="fetchLoading && page == 1" class="grid grid-cols-12 gap-4 mt-8">

        <div v-for="item in 3 " class="md:col-span-4 col-span-12">
          <UCard class=" rounded-3xl">
            <USkeleton class="aspect-plaque"/>
            <div class="grid grid-cols-12 gap-4 mt-4">
              <USkeleton class="h-4 col-span-8" />
              <USkeleton class="h-4 col-span-4" />

            </div>

            <template #footer>
              <div class="grid grid-cols-12 gap-4">
                <USkeleton class="h-4 col-span-10" />
                <USkeleton class="h-4 col-span-10" />
                <USkeleton class="h-4 col-span-10" />
                <USkeleton class="h-4 col-span-2" />

              </div>
            </template>
          </UCard>
        </div>
      </div>


      <div v-else class="grid grid-cols-12">
        <div v-if="contracts && contracts.length > 0" class="col-span-12 grid grid-cols-12 gap-4 mt-8">

          <NuxtLink v-for="item in contracts" :key="item.id" :to="`/contracts/${item.id}`" class="md:col-span-4 col-span-12">
            <UCard class=" rounded-3xl cursor-pointer">
              <PlaqueShow v-if="item.car_plaque" :plaque="item.car_plaque" text-class="text-xl"/>


              <div class="text-sm">
                <div v-if="item.seller_national_code" class="flex justify-between mt-2">
                  <span>کد ملی فروشنده</span>
                  <span class="text-gray-500">{{item.seller_national_code}}</span>
                </div>

                <div v-if="item.buyer_national_code" class="flex justify-between mt-2">
                  <span>کد ملی خریدار</span>
                  <span class="text-gray-500">{{item.buyer_national_code}}</span>
                </div>

                <div v-if="item.buyer_national_code" class="flex justify-between mt-2">
                  <span>تاریخ ایجاد</span>
                  <span class="text-gray-500" dir="ltr">{{timeToAgo(item.created_at)}}</span>
                </div>
              </div>

              <div class="flex justify-between mt-2">
                <span class="text-sm">وضعیت</span>
                <ContractStatusBadge :contract="item"/>
              </div>


              <template #footer>
                <div class="flex flex-row justify-between">
                  <div>
                    <span>کد رهگیری: </span>
                    <span class="text-gray-500">{{item.tracking_code}}</span>
                  </div>

                  <UIcon name="mynaui:chevron-left" class="h-6 w-6 fill-gray-300"/>
                </div>
              </template>
            </UCard>
          </NuxtLink>
        </div>


        <div v-else class="col-span-12 mt-8 flex flex-col justify-center items-center h-44">
          <p>مبایعه‌نامه‌ای یافت نشد</p>

        </div>

      </div>


      <div ref="moreRef" class="col-span-12 flex justify-center items-center">
        <UButton v-if="fetchLoading" loading disabled variant="ghost" />
      </div>


    </div>



  </div>
</template>

<style scoped></style>
