<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {planRepository} from "~/repository/plan_repository";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import moment from "moment";
import {PlanCategoryEnums} from "~/enums/plan_category_enums";
import {findPlanCategoryName} from "~/utils/helper";
const toast = useToast()
const { database } = useAppwrite()
const planRepo = planRepository(database)




const updateLoading = ref(false)
const categoryItems = ref<any>([])



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ایجاد پلن جدید`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {

  for(const item in PlanCategoryEnums){
    categoryItems.value.push({
      name: findPlanCategoryName(item),
      value: item
    })
  }

})



const schema = yup.object({
  fa_name: yup.string().required('عنوان را بنویسید'),
  price: yup.number().required('قیمت را بنویسید'),
  category: yup.string().required('دسته بندی را انتخاب کنید'),
})




type Schema = yup.InferType<typeof schema>

const state = reactive({
  fa_name: undefined,
  price: undefined,
  category: undefined,
  days: undefined,
  limit: undefined,
  describation: undefined,
  created_at: moment().format('YYYY-MM-DD HH:mm:ss'),
  updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
})

const  editorChange = async (event: any) => {
  state.describation = event
}

const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await planRepo.create(state)
  updateLoading.value = false
  if(res){
    toast.add({title: "پلن ایجاد شد"})
  }else{
    toast.add({title: "مشکلی در ایجاد پلن رخ داد.", color: "red"})
  }

}








</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ایجاد پلن جدید</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'پلن‌ها', to: '/plans' },{ label: 'ایجاد پلن جدید' }]"
    />



    <div  class="grid grid-cols-12 gap-8 mt-14">

      <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
        <UCard class="md:m-0 m-4">

          <template #header>
            <span>ایجاد پلن جدید</span>
          </template>

          <div class="flex flex-col space-y-4">

            <UFormGroup label="عنوان پلن" name="fa_name">
              <UInput v-model="state.fa_name" size="md" placeholder="عنوان پلن" />
            </UFormGroup>

            <UFormGroup label="توضیحات پلن" name="describation">
              <HtmlEditor :init-content="state.describation" @change="editorChange" placeholder="متن پلن" />
            </UFormGroup>

            <UFormGroup label="تعداد روز" name="days">
              <UInput type="number" v-model="state.days" size="md" placeholder="تعداد روز" />
            </UFormGroup>

            <UFormGroup label="تعداد قولنامه" name="limit">
              <UInput type="number" v-model="state.limit" size="md" placeholder="تعداد قولنامه" />
            </UFormGroup>

            <UFormGroup label="دسته بندی" name="category">
              <USelect v-model="state.category" :options="categoryItems" option-attribute="name"/>
            </UFormGroup>

            <UFormGroup label="مبلغ (تومان)" name="price">
              <UInput type="number" v-model="state.price" placeholder="مبلغ (تومان)"/>
            </UFormGroup>

            <UFormGroup label="تاریخ بروزرسانی" name="updated_at">
              <UInput type="datetime-local" v-model="state.updated_at" size="md" placeholder="تاریخ بروزرسانی" />
            </UFormGroup>

            <UFormGroup label="تاریخ ایجاد" name="created_at">
              <UInput type="datetime-local" v-model="state.created_at" size="md" placeholder="تاریخ ایجاد"/>
            </UFormGroup>
          </div>

          <template #footer>
            <UButton type="submit" :loading="updateLoading" label="ایجاد پلن" size="lg"/>
          </template>

        </UCard>
      </UForm>



    </div>

  </div>

</template>

<style scoped>

</style>