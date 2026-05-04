<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {circularRepository} from "~/repository/circular_repository";
import {generateCircularLink} from "~/utils/generateAppwriteFileLink";
import {timeToAgo} from "~/utils/helper";
import type {Circular} from "~/types/circular";
import {content} from "#tailwind-config";
import DeleteSingleCircular from "~/components/DeleteSingleCircular.vue";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const circularRepo = circularRepository(database)




const fetchLoading = ref(true)
const circular = ref<Circular|null>(null)



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - بخشنامه`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {
  await fetchCircular()
})


async function fetchCircular() {
  fetchLoading.value = true
  circular.value = await circularRepo.get(route.params.id.toString())

  fetchLoading.value = false

}



async  function refresh() {
  circular.value = null
  await fetchCircular()
}



const afterDelete = (event:any) => {
  router.push({path: "/circulars"})
}



</script>

<template>


 <div>

   <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
     <NuxtLink @click="$router.back()">
       <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
     </NuxtLink>
     <h1 class="text-xl">بخشنامه</h1>
     <span class="w-6"></span>
   </div>



   <div class="flex md:justify-between justify-end md:mt-0 mt-16">

     <UBreadcrumb
         class="md:block hidden mb-4"
         divider="/"
         :links="[{ label: 'بخشنامه‌ها', to: '/circulars' },{ label: 'نمایش بخشنامه' }]"
     />





     <div class="md:ml-0 ml-4 flex">
       <UTooltip text="ویرایش">
         <NuxtLink :to="`/circulars/${circular?.id}/edit`" class="w-6 h-6 mx-2">
           <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>                </NuxtLink>
       </UTooltip>

       <DeleteSingleCircular :document-id="circular?.id" @afterDelete="afterDelete" />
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


       <div v-else class="md:col-span-12 col-span-12 grid grid-cols-12">
         <div v-if="circular" class="col-span-12 grid grid-cols-12 gap-8">

           <UCard class="col-span-12">
             <div class="grid grid-cols-12 md:gap-8 gap-4">

               <div class="md:col-span-6 col-span-12 md:p-0 p-4">
                 <h6 class="text-2xl">{{circular.title}}</h6>
                 <div >
                   <UDivider class="my-4"
                             :label="timeToAgo(circular.created_at)"
                             type="dashed" size="xs"
                             :ui="{ label: 'text-xs text-gray-400' }" />
                 </div>
                 <p class="text-sm text-gray-500">{{circular.summery}}</p>
               </div>

               <div class="md:col-span-6 col-span-12 md:px-0 px-4">
                 <img v-if="circular.images" class="aspect-video rounded-2xl" :src="generateCircularLink(circular.images![0])" :alt="circular.title"/>
                 <div v-else class="aspect-video bg-gray-100 dark:bg-gray-900 rounded-2xl"></div>
               </div>

             </div>

             <div class="col-span-12 leading-loose md:px-0 px-4 html-content" v-html="circular?.html">
             </div>

             <div class="flex justify-between">
               <StatusBadge :status="circular?.status"/>
               <span class="text-sm text-gray-500">{{timeToAgo(circular?.created_at)}}</span>
             </div>

           </UCard>

         </div>


         <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

           <p>بخشنامهی یافت نشد</p>

           <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت بخشنامه" />

         </div>
       </div>

     </div>
   </div>

 </div>

</template>

<style scoped>

</style>