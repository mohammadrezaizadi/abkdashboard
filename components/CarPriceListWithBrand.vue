<script setup lang="ts">

import {ref} from 'vue'

import {brandRepository} from "~/repository/brand_repository";
import {carPriceRepository} from "~/repository/car_price_repository";
import type {CarPrice} from "~/types/car_price";
import fa from "@vee-validate/i18n/dist/locale/fa.json";


const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)
const carPriceRepo = carPriceRepository(database)

const  props = defineProps(["brand_id"])


const showFactoryPrice = ref<boolean>(false)
const offset = ref<number>(0)
const limit = ref<number>(25)
const page = ref<number>(1)
const total = ref<number>(0)
const searchText = ref<string>('')
const fetchLoading = ref(false)
const carPrices = ref<CarPrice[]|null>(null)

const moreRef = ref(null)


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

function setSearchQueryParams() {

  if(route.query.text){
    searchText.value = route.query.text.toString();
  }

}


async function fetchData() {

  if(page.value > 1){
    offset.value = (page.value * limit.value) - limit.value
  }else{
    offset.value = 0
  }

  fetchLoading.value = true


  let brandIds = [props.brand_id];

  if(props.brand_id == "other"){

    const otherRes = await brandRepo.indexOtherBrands();

    if(otherRes){
      brandIds = otherRes.map((item) => item.id);
    }

  }


  const res = await carPriceRepo.indexWithBrand(brandIds,  searchText.value, limit.value, offset.value)

  if(res[0]){

    if(carPrices.value){
      carPrices.value.push(...res[0])
    }else{
      carPrices.value = res[0]
    }
    total.value = res[1]
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (carPrices.value?.length ?? 0)) || page.value == 1 && !carPrices.value){

    console.log(`next page ${page.value}`)
    console.log(`carPrices.value?.length ${carPrices.value?.length}`)
    await  fetchData()
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }


}



onMounted(() => {
  setSearchQueryParams()
  if (moreRef.value) {
    observer.observe(moreRef.value)
  }
})


</script>

<template>
  <div class="grid grid-cols-12">

    <div class="md:col-start-3 md:col-span-8 col-span-12 grid grid-cols-12">

      <div class="md:col-span-6 col-span-12 md:hidden flex md:justify-end md:gap-4 justify-between items-center md:mt-0" v-auto-animate>
        <UButton @click="showFactoryPrice = false" key="factory" variant="outline" :color="showFactoryPrice ? 'gray' : 'orange'" :disabled="!showFactoryPrice" label="قیمت بازار" />
        <UButton @click="showFactoryPrice = true" key="market" variant="outline" :color="showFactoryPrice ? 'orange' : 'gray'" :disabled="showFactoryPrice" label="قیمت کارخانه" />
      </div>

      <div class="md:col-span-6 col-span-12 mt-4">
        <form class="">
          <UInput
              name="text"
              id="text"
              v-model="searchText"
              class="md:w-52 w-full"
              color="gray"
              variant="outline"
              placeholder="جستجو..."
              icon="i-heroicons-magnifying-glass-20-solid"
          />
        </form>
      </div>

    </div>


    <div class="md:col-start-3 md:col-span-8 col-span-12">

      <div v-if="fetchLoading && page == 1" class="grid grid-cols-12 gap-4 mt-4">
        <USkeleton class="col-span-12 h-16" v-for="item in 3" />
      </div>
      <div v-else>

        <div v-if="carPrices && carPrices.length > 0">

          <div class="flex justify-between px-4 pt-4 text-sm ">
            <div class="flex flex-col basis-6/12">
              <span>نام خودرو (مدل)</span>
            </div>
            <div class="md:basis-3/12 basis-6/12" v-auto-animate>
              <span key="label">{{showFactoryPrice ? 'قیمت کارخانه (تومان)' : 'قیمت بازار (تومان)'}}</span>
            </div>
            <div class="md:basis-3/12 basis-6/12 md:block hidden">
              <span>قیمت کارخانه (تومان)</span>
            </div>
          </div>

          <div v-for="item in carPrices" :key="`price_list_item_${item.id}`" class="flex justify-between gap-4 mt-4 bg-gray-50 dark:bg-zinc-900 p-4 rounded-lg items-center" v-auto-animate>
            <div class="flex flex-col basis-6/12">
              <span>{{item.name}}</span>
              <span class="text-gray-500 text-xs">{{item.type}}</span>
            </div>
            <div class="md:basis-3/12 basis-6/12">
              <span key="item_price">{{showFactoryPrice ? item.factory_price?.toLocaleString('en-US') : item.market_price?.toLocaleString('en-US')}}</span>
            </div>
            <div class="md:basis-3/12 basis-6/12  md:block hidden">
              <span>{{item.factory_price?.toLocaleString('en-US')}}</span>
            </div>
          </div>

        </div>

        <div v-else class="flex flex-col justify-center items-center h-44">

          <p>قیمتی یافت نشد</p>

        </div>

      </div>

      <div ref="moreRef" class="flex justify-center items-center">
        <UButton v-if="fetchLoading" loading disabled variant="ghost" />
      </div>

    </div>

  </div>
</template>

<style scoped>

</style>