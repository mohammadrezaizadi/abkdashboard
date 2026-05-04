<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {planRepository} from "~/repository/plan_repository";
import type {Plan} from "~/types/plan";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import {findPlanCategoryName} from "~/utils/helper";
import moment from "moment";
import {PlanCategoryEnums} from "~/enums/plan_category_enums";
const route = useRoute()
const toast = useToast()
const router = useRouter()
const { database } = useAppwrite()
const planRepo = planRepository(database)




const fetchLoading = ref(true)
const updateLoading = ref(false)
const plan = ref<Plan|null>(null)
const categoryItems = ref<any>([])



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ویرایش پلن`,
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

  await fetchPlan()
})


async function fetchPlan() {
  fetchLoading.value = true
  plan.value = await planRepo.get(route.params.id.toString())
  state.fa_name = plan.value?.fa_name
  state.describation = plan.value?.describation
  state.days = plan.value?.days
  state.price = plan.value?.price
  state.limit = plan.value?.limit
  state.category = plan.value?.category
  state.created_at = plan.value?.created_at != null ? moment(plan.value?.created_at, 'YYYY-MM-DD HH:mm:ss').format('YYYY-MM-DD HH:mm:ss') : moment().format('YYYY-MM-DD HH:mm:ss')
  state.updated_at = moment().format('YYYY-MM-DD HH:mm:ss')

  fetchLoading.value = false

}



async  function refresh() {
  plan.value = null
  await fetchPlan()
}


const schema = yup.object({
  fa_name: yup.string().required('عنوان را بنویسید'),
  price: yup.number().required('قیمت را بنویسید'),
  category: yup.string().required('دسته بندی را انتخاب کنید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  fa_name: plan.value?.fa_name,
  price: plan.value?.price,
  category: plan.value?.category,
  days: plan.value?.days,
  limit: plan.value?.limit,
  describation: plan.value?.describation,
  created_at: plan.value?.created_at,
  updated_at: plan.value?.updated_at,
})



const  editorChange = async (event: any) => {
  state.describation = event
}

const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await planRepo.update(state, plan.value?.id)
  updateLoading.value = false
  if(res){
    toast.add({title: "پلن بروزرسانی شد"})
  }else{
    toast.add({title: "مشکلی در بروزرسانی پلن رخ داد.", color: "red"})
  }

}








</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ویرایش پلن</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'پلن‌ها', to: '/plans' },{ label: 'ویرایش پلن' }]"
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
        <div v-if="plan" class="col-span-12 grid grid-cols-12 gap-8">

          <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
            <UCard class="md:m-0 m-4">

              <template #header>
                <span>ویرایش پلن</span>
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
                <UButton type="submit" :loading="updateLoading" label="بروزرسانی پلن" size="lg"/>
              </template>

            </UCard>
          </UForm>



        </div>


        <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

          <p>پلنی یافت نشد</p>

          <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت پلن" />

        </div>
      </div>

    </div>

  </div>

</template>

<style scoped>

</style>