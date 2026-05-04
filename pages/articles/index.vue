<script setup lang="ts">

import {ref} from 'vue'
import {articleRepository} from "~/repository/article_repository";
import {generateArticleLink, generateCircularLink} from "~/utils/generateAppwriteFileLink";
import {findArticleStatusName, timeToAgo} from "~/utils/helper";
import type {Article} from "~/types/article";
import DeleteSingleArticle from "~/components/DeleteSingleArticle.vue";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const articleRepo = articleRepository(database)


useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - اخبار',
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


const afterDelete = (event:any) => {
  if(event && articles.value && articles.value.length > 0){
    articles.value = articles.value.filter((item) => item.id != event)
  }
}



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="اخبار"/>


    <UButton to="/articles/create" :ui="{ rounded: 'rounded-full' }" class="h-14 w-14 fixed bottom-4 left-4
    drop-shadow flex items-center justify-center md:hidden z-10">
      <UIcon name="mynaui:plus" class="text-3xl" />
    </UButton>

    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'اخبار'}]"
        />

        <UButton
            to="/articles/create"
            label="ایجاد خبر جدید"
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
              <div class="basis-1/12"><span>تصویر</span></div>
              <div class="basis-5/12"><span>عنوان</span></div>
              <div class="basis-2/12"><span>وضعیت انتشار</span></div>
              <div class="basis-2/12"><span>تاریخ انتشار</span></div>
              <div class="basis-2/12 flex items-center justify-center"><span></span></div>
            </div>
          </UCard>
        </div>


        <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
          <p>در حال دریافت اطلاعات</p>
        </div>

        <div v-if="articles && articles.length > 0" class="md:w-full w-[50rem] px-0.5">


          <UCard v-for="item in articles" :key="item.id"
                 class="mt-4 hover:bg-gray-50 dark:hover:bg-gray-900">

            <div class="flex items-center">
              <div class="basis-1/12">

                <NuxtLink :to="`/articles/${item.id}`">
                  <div class="w-12">
                    <img v-if="item.images && item.images.length > 0"
                        class="aspect-square object-cover cursor-pointer rounded-lg"
                        :src="generateArticleLink(item.images)"
                        alt="title">

                    <div v-else class="aspect-square object-cover cursor-pointer rounded-lg bg-gray-200 dark:bg-gray-700"></div>
                  </div>
                </NuxtLink>

              </div>
              <div class="basis-5/12">
                <NuxtLink :to="`/articles/${item.id}`"
                          class="text-sm cursor-pointer">{{item.title ?? ''}}</NuxtLink>
              </div>
              <div class="basis-2/12"><StatusBadge :status="item.status" /></div>
              <div class="basis-2/12"><span class="text-gray-500 text-xs" dir="ltr">{{timeToAgo(item.created_at)}}</span></div>
              <div class="basis-2/12 flex items-center justify-center">
                <UTooltip text="نمایش">
                  <NuxtLink :to="`/articles/${item.id}`" class="w-6 h-6">
                    <UIcon name="hugeicons:eye" class="w-6 h-6 text-gray-500 hover:text-gray-600 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <UTooltip text="ویرایش">
                  <NuxtLink :to="`/articles/${item.id}/edit`" class="w-6 h-6 mx-2">
                    <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>
                  </NuxtLink>
                </UTooltip>

                <DeleteSingleArticle :document-id="item.id" @afterDelete="afterDelete"/>

                <SendNotificationForAllUsers
                    :title="item.title"
                    :body="item.summery"
                    :image="generateCircularLink(item.images)"
                    :metadata="{callback_url: `/articles/${item.id}`}"
                    class="mr-2"
                />

              </div>
            </div>

          </UCard>
        </div>

        <div v-if="(!articles || articles.length <= 0) && !fetchLoading" class="h-64 flex items-center justify-center flex-col">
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