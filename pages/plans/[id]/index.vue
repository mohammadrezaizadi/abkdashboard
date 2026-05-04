<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {planRepository} from "~/repository/plan_repository";
import {findPlanCategoryName, timeToAgo} from "~/utils/helper";
import type {Plan} from "~/types/plan";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const planRepo = planRepository(database)




const fetchLoading = ref(true)
const plan = ref<Plan|null>(null)



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - پلن`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {
  await fetchPlan()
})


async function fetchPlan() {
  fetchLoading.value = true
  plan.value = await planRepo.get(route.params.id.toString())

  fetchLoading.value = false

}



async  function refresh() {
  plan.value = null
  await fetchPlan()
}



const afterDelete = (event:any) => {
  router.push({path: "/plans"})
}



</script>

<template>


 <div>

   <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
     <NuxtLink @click="$router.back()">
       <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
     </NuxtLink>
     <h1 class="text-xl">پلن</h1>
     <span class="w-6"></span>
   </div>



   <div class="flex md:justify-between justify-end md:mt-0 mt-16">

     <UBreadcrumb
         class="md:block hidden mb-4"
         divider="/"
         :links="[{ label: 'پلن‌ها', to: '/plans' },{ label: 'نمایش پلن' }]"
     />





     <div class="md:ml-0 ml-4 flex">
       <UTooltip text="ویرایش">
         <NuxtLink :to="`/plans/${plan?.id}/edit`" class="w-6 h-6 mx-2">
           <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>                </NuxtLink>
       </UTooltip>

       <DeleteSinglePlan :document-id="plan?.id" @afterDelete="afterDelete" />
     </div>

   </div>



   <div class="w-full md:pt-4 flex">

     <div class="grid grid-cols-12">

       <div v-if="fetchLoading" class="md:col-span-12 col-span-12 grid grid-cols-12">
         <div class="col-span-12 grid grid-cols-12 gap-8">

           <div class="md:col-span-6 col-span-12 md:p-0 p-4">
             <USkeleton class="h-4 w-full mb-8" />
             <USkeleton class="h-8 w-full" />
           </div>

           <div class="md:col-span-6 col-span-12 md:px-0 px-4">
             <USkeleton class="aspect-video h-64" :ui="{ rounded: 'rounded-2xl' }" />
           </div>

         </div>
       </div>


       <div v-else class="md:col-span-12 col-span-12 grid grid-cols-12 ">
         <div v-if="plan" class="col-span-12 grid grid-cols-12 gap-8">

           <UCard class="col-span-12 w-full">
             <h6 class="text-2xl">{{plan.fa_name}}</h6>
             <div class="col-span-12 leading-loose md:px-0 px-4 html-content" v-html="plan?.describation">
             </div>

             <div>مبلغ: <span>{{plan?.price?.toLocaleString()}}</span> تومان</div>
             <div>دسته بندی: <span>{{findPlanCategoryName(plan?.category)}}</span></div>
             <div>تعداد روز: <span>{{plan?.days}}</span></div>
             <div>تعداد قولنامه: <span>{{plan?.limit}}</span></div>

             <div class="flex justify-between">
               <span class="text-sm text-gray-500">{{timeToAgo(plan?.created_at)}}</span>
             </div>

           </UCard>

         </div>


         <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

           <p>پلنی یافت نشد</p>

           <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت پلن" />

         </div>
       </div>

     </div>
   </div>

 </div>

</template>

<style scoped>

</style>