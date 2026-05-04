<script setup lang="ts">

import {ref} from 'vue'
import {articleRepository} from "~/repository/article_repository";
import {generateArticleLink} from "~/utils/generateAppwriteFileLink";
import {findArticleStatusName, timeToAgo} from "~/utils/helper";
import type {Article} from "~/types/article";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const articleRepo = articleRepository(database)


useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - سیگنال‌ها',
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
const articles = ref<Article[]|null>(null)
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
  const res = await articleRepo.index(offset.value, limit.value, searchText.value)

  console.log(res)
  if(res[0]){
    if(articles.value){
      articles.value.push(...res[0])
    }else{
      articles.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (articles.value?.length ?? 0)) || page.value == 1 && !articles.value){

    await  fetchData()
  }


}



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="سیگنال‌ها"/>
    

    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'سیگنال‌ها'}]"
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



      <UCard class="mt-4 sticky top-[4.6rem] z-10 md:block hidden">
        <div class="flex items-center">
          <div class="basis-1/12"><span>تصویر</span></div>
          <div class="basis-5/12"><span>عنوان</span></div>
          <div class="basis-2/12"><span>وضعیت انتشار</span></div>
          <div class="basis-2/12"><span>تاریخ انتشار</span></div>
          <div class="basis-2/12 flex items-center justify-center"><span></span></div>
        </div>
      </UCard>






      <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
        <p>در حال دریافت اطلاعات</p>
      </div>


      <div v-else>

        <UCard  v-if="articles && articles.length > 0" v-for="item in articles" :key="item.id"
                :to="`/articles/${item.id}`" class="mt-4 hover:bg-gray-50 dark:hover:bg-gray-900">

          <div class="md:flex items-center hidden">
            <div class="basis-1/12">
              <div class="w-12">
                <img
                    class="aspect-square object-cover cursor-pointer rounded-lg"
                    :src="generateArticleLink(item.images)"
                    alt="title">
              </div>
            </div>
            <div class="basis-5/12"><span class="text-sm cursor-pointer">{{item.title ?? ''}}</span></div>
            <div class="basis-2/12"><StatusBadge :status="item.status" /></div>
            <div class="basis-2/12"><span class="text-gray-500 text-xs" dir="ltr">{{timeToAgo(item.created_at)}}</span></div>
            <div class="basis-2/12 flex items-center justify-center">
              <UTooltip text="نمایش">
                <UIcon name="hugeicons:eye" class="w-6 h-6 text-gray-500 hover:text-gray-600 cursor-pointer"/>
              </UTooltip>

              <UTooltip text="ویرایش">
                <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer mx-2"/>
              </UTooltip>

              <UTooltip text="حذف">
                <UIcon name="hugeicons:delete-02" class="w-6 h-6 text-gray-500 hover:text-red-500 cursor-pointer" />
              </UTooltip>

            </div>
          </div>

          <div class="md:hidden flex">

            <div class="w-28 ml-4">
              <img
                  class="aspect-square object-cover rounded-lg"
                  :src="generateArticleLink(item.images)"
                  :alt="item.title">
            </div>


            <div class="grow flex flex-col justify-between">
              <span class="text-sm">خطرات نشستن بیش از حد؛ چگونه با بی‌تحرکی مقابله کنیم؟</span>

              <div class="flex justify-between items-center mt-2">
                <div >
                  <span class="">
                    <StatusBadge class="px-1 py-0.5 rounded-lg text-xs ml-4" :status="item.status" />
                  </span>
                  <span class="text-gray-500 text-xs" dir="ltr">{{timeToAgo(item.created_at)}}</span>
                </div>
                <UIcon name="hugeicons:more-vertical-circle-01" class="w-6 h-6 text-gray-500 hover:text-gray-600 cursor-pointer"/>
              </div>
            </div>


          </div>
        </UCard>



        <div v-else class="h-64 flex items-center justify-center flex-col">

          <p>خبری یافت نشد</p>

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