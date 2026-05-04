<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {articleRepository} from "~/repository/article_repository";
import {generateArticleLink} from "~/utils/generateAppwriteFileLink";
import {timeToAgo} from "~/utils/helper";
import type {Article} from "~/types/article";
import {content} from "#tailwind-config";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const articleRepo = articleRepository(database)




const fetchLoading = ref(true)
const article = ref<Article|null>(null)



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - خبر`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {
  await fetchArticle()
})


async function fetchArticle() {
  fetchLoading.value = true
  article.value = await articleRepo.get(route.params.id.toString())

  fetchLoading.value = false

}



async  function refresh() {
  article.value = null
  await fetchArticle()
}



const afterDelete = (event:any) => {
  router.push({path: "/articles"})
}



</script>

<template>


 <div>

   <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
     <NuxtLink @click="$router.back()">
       <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
     </NuxtLink>
     <h1 class="text-xl">خبر</h1>
     <span class="w-6"></span>
   </div>



   <div class="flex md:justify-between justify-end md:mt-0 mt-16">

     <UBreadcrumb
         class="md:block hidden mb-4"
         divider="/"
         :links="[{ label: 'اخبار', to: '/articles' },{ label: 'نمایش خبر' }]"
     />





     <div class="md:ml-0 ml-4 flex">
       <UTooltip text="ویرایش">
         <NuxtLink :to="`/articles/${article?.id}/edit`" class="w-6 h-6 mx-2">
           <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>                </NuxtLink>
       </UTooltip>

       <DeleteSingleArticle :document-id="article?.id" @afterDelete="afterDelete" />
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
         <div v-if="article" class="col-span-12 grid grid-cols-12 gap-8">

           <UCard class="col-span-12">
             <div class="grid grid-cols-12 md:gap-8 gap-4">

               <div class="md:col-span-6 col-span-12 md:p-0 p-4">
                 <h6 class="text-2xl">{{article.title}}</h6>
                 <div >
                   <UDivider class="my-4"
                             :label="timeToAgo(article.created_at)"
                             type="dashed" size="xs"
                             :ui="{ label: 'text-xs text-gray-400' }" />
                 </div>
                 <p class="text-sm text-gray-500">{{article.summery}}</p>
               </div>

               <div class="md:col-span-6 col-span-12 md:px-0 px-4">
                 <img v-if="article.images" class="aspect-video rounded-2xl" :src="generateArticleLink(article.images![0])" :alt="article.title"/>
                 <div v-else class="aspect-video bg-gray-100 dark:bg-gray-900 rounded-2xl"></div>
               </div>

             </div>

             <div class="col-span-12 leading-loose md:px-0 px-4 html-content" v-html="article?.html">
             </div>

             <div class="flex justify-between">
               <StatusBadge :status="article?.status"/>
               <span class="text-sm text-gray-500">{{timeToAgo(article?.created_at)}}</span>
             </div>

           </UCard>

         </div>


         <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

           <p>خبری یافت نشد</p>

           <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت خبر" />

         </div>
       </div>

     </div>
   </div>

 </div>

</template>

<style scoped>

</style>