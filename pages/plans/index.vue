<script setup lang="ts">

import {ref} from 'vue'
import {planRepository} from "~/repository/plan_repository";
import {findPlanCategoryName, timeToAgo} from "~/utils/helper";
import type {Plan} from "~/types/plan";
import DeleteSinglePlan from "~/components/DeleteSinglePlan.vue";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const planRepo = planRepository(database)


useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - پلن‌ها',
})

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})

const offset = ref<number>(0)
const limit = ref<number>(15)
const page = ref<number>(1)
const total = ref<number>(0)
const searchText = ref<string>('')
const fetchLoading = ref(false)
const plans = ref<Plan[]|null>(null)
const moreRef = ref(null)



function setSearchQueryParams() {

  if(route.query.q){
    searchText.value = route.query.q.toString();
  }

}



onMounted( async () => {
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


  if (moreRef.value) {
    observer.observe(moreRef.value)
  }
})


async function fetchData() {

  if(page.value > 1){
    offset.value = (page.value * limit.value) - limit.value
  }else{
    offset.value = 0
  }

  fetchLoading.value = true
  const res = await planRepo.index(offset.value, limit.value, searchText.value)

  console.log(res)
  if(res[0]){
    if(plans.value){
      plans.value.push(...res[0])
    }else{
      plans.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (plans.value?.length ?? 0)) || page.value == 1 && !plans.value){

    await  fetchData()
  }


}


const afterDelete = (event:any) => {
  if(event && plans.value && plans.value.length > 0){
    plans.value = plans.value.filter((item) => item.id != event)
  }
}



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="پلن‌ها"/>


    <UButton to="/plans/create" :ui="{ rounded: 'rounded-full' }" class="h-14 w-14 fixed bottom-4 left-4
    drop-shadow flex items-center justify-center md:hidden z-10">
      <UIcon name="mynaui:plus" class="text-3xl" />
    </UButton>

    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'پلن‌ها'}]"
        />

        <UButton
            to="/plans/create"
            label="ایجاد پلن جدید"
            icon="hugeicons:add-01"
        />
      </div>


      <form class="md:col-span-4 col-span-12 mt-8">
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


      <div class="md:overscroll-x-none overflow-x-auto hide-scroll-bar">


        <div class="md:w-full w-[50rem] px-0.5 mt-4 ">
          <UCard class="">
            <div class="flex items-center">
              <div class="basis-3/12"><span>عنوان</span></div>
              <div class="basis-2/12"><span>دسته بندی</span></div>
              <div class="basis-1/12"><span>قیمت <span class="text-xs">(تومان)</span></span></div>
              <div class="basis-1/12"><span>روزها</span></div>
              <div class="basis-1/12"><span>قولنامه‌ها</span></div>
              <div class="basis-2/12"><span>تاریخ انتشار</span></div>
              <div class="basis-2/12 flex items-center justify-center"><span></span></div>
            </div>
          </UCard>
        </div>


        <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
          <p>در حال دریافت اطلاعات</p>
        </div>

        <div v-if="plans && plans.length > 0" class="md:w-full w-[50rem] px-0.5">


          <UCard v-for="item in plans" :key="item.id"
                 class="mt-4 hover:bg-gray-50 dark:hover:bg-gray-900">

            <div class="flex items-center">
              <div class="basis-3/12">
                <NuxtLink :to="`/plans/${item.id}`"
                          class="text-sm cursor-pointer">{{item.fa_name ?? ''}}</NuxtLink>
              </div>
              <div class="basis-2/12"><span class="text-gray-500 text-xs" dir="ltr">{{findPlanCategoryName(item.category)}}</span></div>
              <div class="basis-1/12"><span class="text-gray-500 text-xs" dir="ltr">{{item.price?.toLocaleString()}}</span></div>
              <div class="basis-1/12"><span class="text-gray-500 text-xs" dir="ltr">{{item.days}}</span></div>
              <div class="basis-1/12"><span class="text-gray-500 text-xs" dir="ltr">{{item.limit}}</span></div>
              <div class="basis-2/12"><span class="text-gray-500 text-xs" dir="ltr">{{timeToAgo(item.created_at)}}</span></div>
              <div class="basis-2/12 flex items-center justify-center">
                <UTooltip text="نمایش">
                  <NuxtLink :to="`/plans/${item.id}`" class="w-6 h-6">
                    <UIcon name="hugeicons:eye" class="w-6 h-6 text-gray-500 hover:text-gray-600 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <UTooltip text="ویرایش">
                  <NuxtLink :to="`/plans/${item.id}/edit`" class="w-6 h-6 mx-2">
                    <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>


                <DeleteSinglePlan :document-id="item.id" @afterDelete="afterDelete" />

              </div>
            </div>

          </UCard>
        </div>

        <div v-if="(!plans || plans.length <= 0) && !fetchLoading" class="h-64 flex items-center justify-center flex-col">
          <p>پلنی یافت نشد</p>
        </div>
      </div>




      <div ref="moreRef" class="col-span-12 flex justify-center items-center">
        <UButton v-if="fetchLoading" loading disabled variant="ghost" />
      </div>



    </div>
  </div>

</template>

<style scoped>

</style>