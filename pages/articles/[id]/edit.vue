<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {articleRepository} from "~/repository/article_repository";
import type {Article} from "~/types/article";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import {ArticleStatusEnums} from "~/enums/article_status_enums";
import {findArticleStatusName} from "~/utils/helper";
import {generateArticleLink} from "~/utils/generateAppwriteFileLink";
import moment from "moment";
const route = useRoute()
const toast = useToast()
const router = useRouter()
const { database } = useAppwrite()
const articleRepo = articleRepository(database)




const fetchLoading = ref(true)
const updateLoading = ref(false)
const article = ref<Article|null>(null)
const statusItems = ref<any>([])



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ویرایش خبر`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {

  for(const item in ArticleStatusEnums){
    statusItems.value.push({
      name: findArticleStatusName(item),
      value: item
    })
  }

  await fetchArticle()
})


async function fetchArticle() {
  fetchLoading.value = true
  article.value = await articleRepo.get(route.params.id.toString())
  state.title = article.value?.title
  state.summery = article.value?.summery
  state.html = article.value?.html
  state.status = article.value?.status ?? ArticleStatusEnums.drafted
  state.images = article.value?.images
  state.created_at = article.value?.created_at != null ? moment(article.value?.created_at, 'YYYY-MM-DD HH:mm:ss').format('YYYY-MM-DD HH:mm:ss') : moment().format('YYYY-MM-DD HH:mm:ss')
  state.updated_at = moment().format('YYYY-MM-DD HH:mm:ss')

  fetchLoading.value = false

}



async  function refresh() {
  article.value = null
  await fetchArticle()
}


const schema = yup.object({
  title: yup.string().required('عنوان را بنویسید'),
  summery: yup.string().required('خلاصه را بنویسید'),
  html: yup.string().required('متن را بنویسید'),
  images: yup.array().required('تصویر شاخص را انتخاب کنید'),
  status: yup.string().required('وضعیت را مشخص کنید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  title: article.value?.title,
  summery: article.value?.summery,
  html: article.value?.html,
  category: 'local',
  status: article.value?.status ?? ArticleStatusEnums.drafted,
  images: article.value?.images,
  created_at: article.value?.created_at,
  updated_at: article.value?.updated_at,
})



const  editorChange = async (event: any) => {
  state.html = event
}

const  uploadedImage = async (event: any) => {
  state.images = [event]
}

const  findImageUrl = ():string|null => {
  if(state.images && state.images.length > 0){
    return generateArticleLink(state.images![0]);
  }
  return null
}


const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await articleRepo.update(state, article.value?.id)
  updateLoading.value = false
  if(res){
    toast.add({title: "خبر بروزرسانی شد"})
  }else{
    toast.add({title: "مشکلی در بروزرسانی خبر رخ داد.", color: "red"})
  }

}








</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ویرایش خبر</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'اخبار', to: '/articles' },{ label: 'ویرایش خبر' }]"
    />



    <div class="grid grid-cols-12 md:mt-0 mt-14">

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

          <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
            <UCard class="md:m-0 m-4">

              <template #header>
                <span>ویرایش خبر</span>
              </template>


              <div class="grid grid-cols-12 md:gap-8 gap-4">

                <div class="md:col-span-6 col-span-12 flex flex-col space-y-4 md:order-first order-last md:mb-0 mb-4">

                  <UFormGroup label="عنوان خبر" name="title">
                    <UInput v-model="state.title" size="md" placeholder="عنوان خبر"/>
                  </UFormGroup>


                  <UFormGroup label="خلاصه خبر" name="summery">
                    <UTextarea v-model="state.summery" size="md" placeholder="خلاصه خبر"/>
                  </UFormGroup>
                </div>

                <div class="md:col-span-6 col-span-12">

                  <UFormGroup label="تصویر شاخص" name="images">

                    <div class="aspect-video">
                      <IndexImageEditor
                          @uploaded="uploadedImage"
                          buket-id="articles"
                          :init-image-url="findImageUrl()"/>
                    </div>

                  </UFormGroup>
                </div>

              </div>

             <div class="flex flex-col space-y-4">
               <UFormGroup label="متن خبر" name="html">
                 <HtmlEditor :init-content="state.html" @change="editorChange" placeholder="متن خبر" />
               </UFormGroup>

               <UFormGroup label="وضعیت انتشار" name="status">
                 <USelect v-model="state.status" :options="statusItems" option-attribute="name"/>
               </UFormGroup>


               <UFormGroup label="تاریخ بروزرسانی" name="updated_at">
                 <UInput type="datetime-local" v-model="state.updated_at" size="md" placeholder="تاریخ بروزرسانی" />
               </UFormGroup>

               <UFormGroup label="تاریخ ایجاد" name="created_at">
                 <UInput type="datetime-local" v-model="state.created_at" size="md" placeholder="تاریخ ایجاد"/>
               </UFormGroup>

             </div>

              <template #footer>
                <UButton type="submit" :loading="updateLoading" label="بروزرسانی خبر" size="lg"/>
              </template>

            </UCard>
          </UForm>



        </div>


        <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

          <p>خبری یافت نشد</p>

          <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت خبر" />

        </div>
      </div>

    </div>

  </div>

</template>

<style scoped>

</style>