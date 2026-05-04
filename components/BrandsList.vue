<script setup lang="ts">

import {ref, defineProps, defineEmits} from 'vue'
import {brandRepository} from "~/repository/brand_repository";
import type {Brand} from "~/types/brand";
import BrandActiveBadge from "~/components/BrandActiveBadge.vue";
import {generateFileLink} from "~/utils/generateAppwriteFileLink";
import DeleteSingleBrand from "~/components/DeleteSingleBrand.vue";

const props = defineProps(['parentId'])
const emit = defineEmits(['loadCompleted'])
const route = useRoute()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)



const offset = ref<number>(0)
const limit = ref<number>(15)
const page = ref<number>(1)
const total = ref<number>(0)
const searchText = ref<string>('')
const fetchLoading = ref(true)
const brands = ref<Brand[]|null>(null)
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
    res = await brandRepo.indexChildren(props.parentId, offset.value, limit.value, searchText.value)
  }else{
    res = await brandRepo.indexParents(offset.value, limit.value, searchText.value)
  }

  if(res[0]){
    if(brands.value){
      brands.value.push(...res[0])
    }else{
      brands.value = res[0]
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

  if((total.value > (brands.value?.length ?? 0)) || page.value == 1 && !brands.value){

    await  fetchData()
  }


}


const afterDelete = (event:any) => {
  if(event && brands.value && brands.value.length > 0){
    brands.value = brands.value.filter((item) => item.id != event)
  }
}
</script>

<template>

  <div>


    <form class="md:col-span-4 col-span-12 mt-8 md:px-0 px-4">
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



    <div class="md:overscroll-x-none overflow-x-auto hide-scroll-bar md:p-0 p-4">
      <div class="md:w-full w-[60rem] px-0.5 mt-4 ">
        <UCard class="">
          <div class="flex items-center">
            <div class="basis-1/12"><span>تصویر</span></div>
            <div class="basis-2/12"><span>نام فارسی</span></div>
            <div class="basis-2/12"><span>نام انگلیسی</span></div>
            <div class="basis-2/12"><span>وضعیت نمایش</span></div>
            <div class="basis-2/12"><span>اولویت نمایش</span></div>
            <div class="basis-1/12"><span>برند مهم</span></div>
            <div class="basis-2/12 flex items-center justify-center"><span></span></div>
          </div>
        </UCard>



        <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
          <p>در حال دریافت اطلاعات</p>
        </div>

        <div v-if="brands && brands.length > 0" class="md:w-full w-[60rem] px-0.5">


          <UCard v-for="item in brands" :key="item.id"
                 class="mt-4 hover:bg-gray-50 dark:hover:bg-gray-900">

            <div class="flex items-center">
              <div class="basis-1/12">

                <NuxtLink :to="`/brands/${item.id}`">
                  <div class="w-12 h-12 bg-primary-500 dark:bg-gray-900 rounded">
                    <img v-if="item.logo"
                         class="aspect-square object-contain cursor-pointer rounded-lg"
                         :src="generateFileLink(item.logo)"
                         :alt="item.fa_name">
                  </div>
                </NuxtLink>

              </div>
              <div class="basis-2/12">
                <NuxtLink :to="`/brands/${item.id}`"
                          class="text-sm cursor-pointer">{{item.fa_name ?? ''}}</NuxtLink>
              </div>
              <div class="basis-2/12">
                <NuxtLink :to="`/brands/${item.id}`"
                          class="text-sm cursor-pointer">{{item.en_name ?? ''}}</NuxtLink>
              </div>
              <div class="basis-2/12"><BrandActiveBadge :active="item.active" /></div>
              <div class="basis-2/12"><span class="text-gray-500 text-xs" dir="ltr">{{item.priority ?? 'آخر'}}</span></div>
              <div class="basis-1/12">
                <UIcon v-if="item.famous" name="hugeicons:checkmark-circle-02" class="text-green-500 text-xl"/>
              </div>
              <div class="basis-2/12 flex items-center justify-center">
                <UTooltip text="نمایش">
                  <NuxtLink :to="`/brands/${item.id}`" class="w-6 h-6">
                    <UIcon name="hugeicons:eye" class="w-6 h-6 text-gray-500 hover:text-gray-600 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <UTooltip text="ویرایش">
                  <NuxtLink :to="`/brands/${item.id}/edit`" class="w-6 h-6 mx-2">
                    <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <DeleteSingleBrand :document-id="item.id" @afterDelete="afterDelete"/>

              </div>
            </div>

          </UCard>
        </div>

        <div v-if="(!brands || brands.length <= 0) && !fetchLoading" class="h-64 flex items-center justify-center flex-col">
          <p>برندی یافت نشد</p>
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