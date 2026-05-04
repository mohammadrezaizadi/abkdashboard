<script setup lang="ts">

import {onMounted, ref} from 'vue'
import {brandRepository} from "~/repository/brand_repository";
import {productRepository} from "~/repository/product_repository";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import moment from "moment";
import type {Brand} from "~/types/brand";
import type {Product} from "~/types/product";

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)
const productRepo = productRepository(database)


const product = ref<Product|null>(null)
const brand = ref<Brand|null>(null)
const parentBrand = ref<Brand|null>(null)

const updateLoading = ref(false)
const fetchLoading = ref(true)

useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ایجاد محصول`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})







onMounted( async () => {
  if(route.query.brandId){
    fetchLoading.value = true
    await fetchBrand(route.query.brandId)
    fetchLoading.value = false
  }else {
    router.back()
  }
})

const fetchBrand = async (brandId:any) => {
  brand.value = await brandRepo.get(brandId)
  if(brand.value?.parent_id){
    state.brand_id = brand.value?.id
    state.parent_brand_id = brand.value?.parent_id
    await fetchParentBrand(brand.value!.parent_id)
  }
}


const fetchParentBrand = async (brandId:any) => {
  parentBrand.value = await brandRepo.get(brandId)
}

const schema = yup.object({
  name: yup.string().required('نام محصول را بنویسید'),
  type: yup.string().required('نوع محصول را بنویسید'),
  factory_price: yup.number().required('قیمت کارخانه را بنویسید'),
  market_price: yup.number().required('قیمت بازار را بنویسید'),
  jalali_year: yup.number().required('سال تولید را بنویسید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  brand_id: product.value?.brand_id,
  parent_brand_id: product.value?.parent_brand_id,
  factory_price: product.value?.factory_price,
  market_price: product.value?.market_price,
  jalali_year: product.value?.jalali_year,
  name: product.value?.name,
  type: product.value?.type,
  active: product.value?.active,
  created_at: product.value?.created_at ?? moment().format('YYYY-MM-DD HH:mm:ss'),
  updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
})

const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  let res;
  if(product.value?.id){
    res = await productRepo.update(state, product.value?.id)
  }else {
    res = await productRepo.create(state)
  }
  updateLoading.value = false
  if(res){
    product.value = res
    toast.add({title: "محصول ایجاد شد"})
  }else{
    toast.add({title: "مشکلی در ایجاد محصول رخ داد.", color: "red"})
  }

}


</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ایجاد محصول</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'محصولات', to: '/products' },{ label: 'ایجاد محصول' }]"
    />



    <div  class="grid grid-cols-12 gap-8 mt-14">

      <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
        <UCard class="md:m-0 m-4">

          <template #header>
            <span>ایجاد محصول</span>
          </template>


          <div class="grid grid-cols-12 md:gap-8 gap-4">

            <div class="md:col-span-6 col-span-12 flex flex-col space-y-4 md:order-first order-last md:mb-0 mb-4">

              <UFormGroup v-if="parentBrand" label="برند اصلی">
                <UInput :disabled="true" :value="parentBrand?.fa_name" size="md" placeholder="برند اصلی"/>
              </UFormGroup>

              <UFormGroup v-if="brand" label="برند">
                <UInput :disabled="true" :value="brand?.fa_name" size="md" placeholder="برند"/>
              </UFormGroup>

              <UFormGroup label="نام محصول" name="name">
                <UInput v-model="state.name" size="md" placeholder="نام محصول"/>
              </UFormGroup>

              <UFormGroup label="نوع محصول" name="type">
                <UInput v-model="state.type" size="md" placeholder="نوع محصول"/>
              </UFormGroup>

              <UFormGroup label="سال تولید (شمسی)" name="jalali_year">
                <UInput type="number" v-model="state.jalali_year" size="md" placeholder="سال تولید (شمسی)"/>
              </UFormGroup>

              <UFormGroup label="قیمت کارخانه (تومان)" name="factory_price">
                <UInput type="number" v-model="state.factory_price" size="md" placeholder="قیمت کارخانه (تومان)"/>
                <span class="text-gray-500 text-xs">{{state.factory_price?.toLocaleString('en-US')}}</span>
              </UFormGroup>

              <UFormGroup label="قیمت بازار (تومان)" name="market_price">
                <UInput type="number" v-model="state.market_price" size="md" placeholder="قیمت بازار (تومان)"/>
                <span class="text-gray-500 text-xs">{{state.market_price?.toLocaleString('en-US')}}</span>
              </UFormGroup>

              <UFormGroup label="وضعیت نمایش" name="active">
                <UToggle v-model="state.active" size="md" placeholder="وضعیت نمایش"/>
              </UFormGroup>

              <UFormGroup label="تاریخ بروزرسانی" name="updated_at">
                <UInput type="datetime-local" v-model="state.updated_at" size="md" placeholder="تاریخ بروزرسانی"/>
              </UFormGroup>

              <UFormGroup label="تاریخ ایجاد" name="created_at">
                <UInput type="datetime-local" v-model="state.created_at" size="md" placeholder="تاریخ ایجاد"/>
              </UFormGroup>


            </div>

          </div>

          <template #footer>
            <UButton type="submit" :loading="updateLoading" label="ایجاد محصول" size="lg"/>
          </template>

        </UCard>
      </UForm>



    </div>

  </div>

</template>

<style scoped>

</style>