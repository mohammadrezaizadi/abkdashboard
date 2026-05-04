<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {circularRepository} from "~/repository/circular_repository";
import type {Circular} from "~/types/circular";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import {CircularStatusEnums} from "~/enums/circular_status_enums";
import {findCircularStatusName} from "~/utils/helper";
import {generateCircularLink} from "~/utils/generateAppwriteFileLink";
import moment from "moment";
const toast = useToast()
const { database } = useAppwrite()
const circularRepo = circularRepository(database)




const updateLoading = ref(false)
const statusItems = ref<any>([])



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ایجاد بخشنامه جدید`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {

  for(const item in CircularStatusEnums){
    statusItems.value.push({
      name: findCircularStatusName(item),
      value: item
    })
  }

})



const schema = yup.object({
  title: yup.string().required('عنوان را بنویسید'),
  summery: yup.string().required('خلاصه را بنویسید'),
  html: yup.string().required('متن را بنویسید'),
  images: yup.array().required('تصویر شاخص را انتخاب کنید'),
  status: yup.string().required('وضعیت را مشخص کنید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  title: undefined,
  summery: undefined,
  html: undefined,
  brand_id: null,
  status: CircularStatusEnums.drafted,
  images: <any>[],
  created_at: moment().format('YYYY-MM-DD HH:mm:ss'),
  updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
})



const  editorChange = async (event: any) => {
  state.html = event
}

const  uploadedImage = async (event: any) => {
  state.images = [event]
}

const  findImageUrl = ():string|null => {
  if(state.images && state.images.length > 0){
    return generateCircularLink(state.images![0]);
  }
  return null
}


const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await circularRepo.create(state)
  updateLoading.value = false
  if(res){
    toast.add({title: "بخشنامه ایجاد شد"})
  }else{
    toast.add({title: "مشکلی در ایجاد بخشنامه رخ داد.", color: "red"})
  }

}








</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ایجاد بخشنامه جدید</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'بخشنامه‌ها', to: '/circulars' },{ label: 'ایجاد بخشنامه جدید' }]"
    />



    <div  class="grid grid-cols-12 gap-8 mt-14">

      <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
        <UCard class="md:m-0 m-4">

          <template #header>
            <span>ایجاد بخشنامه جدید</span>
          </template>


          <div class="grid grid-cols-12 md:gap-8 gap-4">

            <div class="md:col-span-6 col-span-12 flex flex-col space-y-4 md:order-first order-last md:mb-0 mb-4">

              <UFormGroup label="عنوان بخشنامه" name="title">
                <UInput v-model="state.title" size="md" placeholder="عنوان بخشنامه"/>
              </UFormGroup>


              <UFormGroup label="خلاصه بخشنامه" name="summery">
                <UTextarea v-model="state.summery" size="md" placeholder="خلاصه بخشنامه"/>
              </UFormGroup>
            </div>

            <div class="md:col-span-6 col-span-12">

              <UFormGroup label="تصویر شاخص" name="images">

                <div class="aspect-video">
                  <IndexImageEditor
                      @uploaded="uploadedImage"
                      buket-id="circulars"
                      :init-image-url="findImageUrl()"/>
                </div>

              </UFormGroup>
            </div>

          </div>

          <div class="flex flex-col space-y-4">
            <UFormGroup label="متن بخشنامه" name="html">
              <HtmlEditor :init-content="state.html" @change="editorChange" placeholder="متن بخشنامه" />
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
            <UButton type="submit" :loading="updateLoading" label="ایجاد بخشنامه" size="lg"/>
          </template>

        </UCard>
      </UForm>



    </div>

  </div>

</template>

<style scoped>

</style>