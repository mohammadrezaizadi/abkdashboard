<script setup lang="ts">

import {ref, defineProps, defineEmits} from 'vue'
import {productRepository} from "~/repository/product_repository";
import type {Product} from "~/types/product";
import ProductActiveBadge from "~/components/ProductActiveBadge.vue";
import ProductListShortEdit from "~/components/ProductListShortEdit.vue";
import {timeToAgo} from "~/utils/helper";

const props = defineProps(['parentId'])
const emit = defineEmits(['loadCompleted'])
const route = useRoute()
const { database } = useAppwrite()
const productRepo = productRepository(database)



const offset = ref<number>(0)
const limit = ref<number>(15)
const page = ref<number>(1)
const total = ref<number>(0)
const searchText = ref<string|undefined>(undefined)
const fetchLoading = ref(true)
const allEditActive = ref<boolean>(false)
const products = ref<Product[]|null>(null)
const moreRef = ref(null)



function setSearchQueryParams() {

  if(route.query.q){
    searchText.value = route.query.q.toString();
  }

}



onMounted( async () => {
  setSearchQueryParams()

  await loadMore()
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


  if (moreRef.value) {
    observer.observe(moreRef.value)
  }
})


const fetchData = async () => {

  if(page.value > 1){
    offset.value = (page.value * limit.value) - limit.value
  }else{
    offset.value = 0
  }

  fetchLoading.value = true

  let res;
  if(props.parentId){
    res = await productRepo.indexWithParentId(props.parentId, offset.value, limit.value, searchText.value)
  }else{
    res = await productRepo.index(offset.value, limit.value, searchText.value)
  }

  if(res[0]){
    if(products.value){
      products.value.push(...res[0])
    }else{
      products.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value

  }

  if(searchText.value == ''){
    emit("loadCompleted", total.value)
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (products.value?.length ?? 0)) || page.value == 1 && !products.value){

    await  fetchData()
  }


}


const afterDelete = (event:any) => {
  if(event && products.value && products.value.length > 0){
    products.value = products.value.filter((item) => item.id != event)
  }
}


const afterItemUpdate = (event:any) => {
  if(products.value && products.value!.length > 0){
    let indexToUpdate = products.value?.findIndex(item => item.id === event.id);
    products.value[indexToUpdate] = event;
    products.value = Object.assign([], products.value);
  }
}





</script>

<template>

  <div>


    <div class="mt-8 md:px-0 px-4 flex md:flex-row flex-col md:justify-between md:space-y-0 space-y-4">
      <form class="">
        <UInput
            name="q"
            id="q"
            v-model="searchText"
            class="md:w-52 w-full"
            color="gray"
            variant="outline"
            placeholder="جستجو..."
            icon="i-heroicons-magnifying-glass-20-solid"
        />
      </form>


      <UButton @click="allEditActive = !allEditActive" :label="allEditActive ? `غیرفعال کردن ویرایش سریع` : `فعال کردن ویرایش سریع`"
               variant="outline" size="xs" :icon="allEditActive ? `hugeicons:cancel-circle` : `hugeicons:pencil-edit-02`"/>
    </div>



    <div class="md:overscroll-x-none overflow-x-auto hide-scroll-bar md:p-0 p-4">
      <div class="md:w-full w-[60rem] px-0.5 mt-4">
        <UCard class="">
          <div class="flex items-center">
            <div class="basis-2/12"><span>نام</span></div>
            <div class="basis-2/12"><span>نوع</span></div>
            <div class="basis-1/12"><span>سال تولید</span></div>
            <div class="basis-2/12"><span>قیمت کارخانه</span></div>
            <div class="basis-1/12"><span>قیمت بازار</span></div>
            <div class="basis-1/12"><span>وضعیت</span></div>
            <div class="basis-2/12"><span>تاریخ بروزرسانی</span></div>
            <div class="basis-1/12 flex items-center justify-center"><span></span></div>
          </div>
        </UCard>



        <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
          <p>در حال دریافت اطلاعات</p>
        </div>

        <div v-if="products && products.length > 0" class="md:w-full w-[60rem] px-0.5">


          <UCard v-for="item in products" :key="item.id"
                 class="mt-4 hover:bg-gray-50 dark:hover:bg-gray-900">
            <ProductListShortEdit v-if="allEditActive" :init-product="item" @updated="afterItemUpdate"/>
            <div v-else class="flex items-center">
              <div class="basis-2/12">
                <NuxtLink :to="`/products/${item.id}`"
                          class="text-xs text-gray-500 cursor-pointer">{{item.name ?? ''}}</NuxtLink>
              </div>
              <div class="basis-2/12">
                <NuxtLink :to="`/products/${item.id}`"
                          class="text-xs text-gray-500 cursor-pointer">{{item.type ?? ''}}</NuxtLink>
              </div>
              <div class="basis-1/12">
                <span class="text-gray-500 text-xs" dir="ltr">{{item.jalali_year ?? '-'}}</span>
              </div>
              <div class="basis-2/12">
                <span class="text-gray-500 text-xs" dir="ltr">{{item.factory_price?.toLocaleString('en-US') ?? '0'}}</span>
              </div>
              <div class="basis-1/12">
                <span class="text-gray-500 text-xs" dir="ltr">{{item.market_price?.toLocaleString('en-US') ?? '0'}}</span>
              </div>
              <div class="basis-1/12"><ProductActiveBadge :active="item.active" /></div>
              <div class="basis-2/12">
                <span class="text-gray-500 text-xs" dir="ltr">{{timeToAgo(item.updated_at)}}</span>
              </div>
              <div class="basis-1/12 flex items-center justify-center">
                <UTooltip text="نمایش">
                  <NuxtLink :to="`/products/${item.id}`" class="w-6 h-6">
                    <UIcon name="hugeicons:eye" class="w-6 h-6 text-gray-500 hover:text-gray-600 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <UTooltip text="ویرایش">
                  <NuxtLink :to="`/products/${item.id}/edit`" class="w-6 h-6 mx-2">
                    <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <DeleteSingleProduct :document-id="item.id" @afterDelete="afterDelete"/>

              </div>
            </div>

          </UCard>
        </div>

        <div v-if="(!products || products.length <= 0) && !fetchLoading" class="h-64 flex items-center justify-center flex-col">
          <p>محصولی یافت نشد</p>
        </div>


        <div ref="moreRef" class="col-span-12 flex justify-center items-center">
          <UButton v-if="fetchLoading" loading disabled variant="ghost" />
        </div>
      </div>


    </div>



  </div>

</template>

<style scoped>

</style>