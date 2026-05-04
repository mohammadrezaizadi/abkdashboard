<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {productRepository} from "~/repository/product_repository";
import {brandRepository} from "~/repository/brand_repository";
import type {Product} from "~/types/product";
import ProductActiveBadge from "~/components/ProductActiveBadge.vue";
import {timeToAgo} from "~/utils/helper";
import type {Brand} from "~/types/brand";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const productRepo = productRepository(database)
const brandRepo = brandRepository(database)




const fetchLoading = ref<boolean>(true)
const product = ref<Product|null>(null)
const brand = ref<Brand|null>(null)
const parentBrand = ref<Brand|null>(null)



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - محصول`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {
  await fetchProduct()
})


const fetchProduct = async () => {
  fetchLoading.value = true
  product.value = await productRepo.get(route.params.id.toString())

  if(product.value?.brand_id){
    await fetchBrand(product.value?.brand_id)
  }

  if(product.value?.parent_brand_id){
    await fetchParentBrand(product.value?.parent_brand_id)
  }

  fetchLoading.value = false
}


const fetchBrand = async (brandId:any) => {
  brand.value = await brandRepo.get(brandId)
}

const fetchParentBrand = async (brandId:any) => {
  parentBrand.value = await brandRepo.get(brandId)
}


const refresh = async () => {
  product.value = null
  await fetchProduct()
}



const afterDelete = (event:any) => {
  router.back()
}


</script>

<template>


  <div >

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()" class="h-6 w-6"
      >
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">محصول</h1>
      <span class="w-6"></span>
    </div>



    <div class="flex md:justify-between justify-end md:mt-0 mt-16">

      <UBreadcrumb
          class="md:block hidden mb-4"
          divider="/"
          :links="[{ label: 'محصولات', to: '/products' },{ label: 'نمایش محصول' }]"
      />





      <div class="md:ml-0 ml-4 flex">
        <UTooltip text="ویرایش">
          <NuxtLink :to="`/products/${product?.id}/edit`" class="w-6 h-6 mx-2">
            <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>
          </NuxtLink>
        </UTooltip>

        <DeleteSingleProduct :document-id="product?.id" @afterDelete="afterDelete" />
      </div>

    </div>



    <div class="w-full md:pt-4 ">

      <div class="grid grid-cols-12 ">

        <div v-if="fetchLoading" class="md:col-span-12 col-span-12 grid grid-cols-12">
          <div class="col-span-12 grid grid-cols-12 gap-8 md:mt-4">

            <div class="md:col-span-12 col-span-12 md:p-0 p-4">
              <USkeleton class="h-8 w-full" />
              <USkeleton class="h-8 w-full mt-4" />
              <USkeleton class="h-8 w-full mt-4" />
              <USkeleton class="h-8 w-full mt-4" />
              <USkeleton class="h-8 w-full mt-4" />
            </div>

          </div>
        </div>


        <div v-else class="md:col-span-12 col-span-12 grid grid-cols-12">

          <div v-if="product" class="col-span-12 md:p-0 p-4">
            <UCard>
              <template #header>
                <span>نمایش محصول</span>
              </template>
              <div class="flex justify-start items-center">
                <span class="ml-2">نام: </span>
                <span class="text-gray-500">{{product?.name}}</span>
              </div>
              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">نوع: </span>
                <span class="text-gray-500">{{product?.type}}</span>
              </div>
              <div class="flex justify-start items-center mt-2" v-if="parentBrand">
                <span class="ml-2">برند اصلی: </span>
                <span class="text-gray-500">{{parentBrand?.fa_name}}</span>
                <NuxtLink :to="`/brands/${parentBrand.id}`" class="mr-4 h-6 w-6">
                  <UIcon name="hugeicons:link-square-01"
                         class="text-blue-500 h-6 w-6"/>
                </NuxtLink>
              </div>
              <div class="flex justify-start items-center mt-2" v-if="brand">
                <span class="ml-2">برند: </span>
                <span class="text-gray-500">{{brand?.fa_name}}</span>
                <NuxtLink :to="`/brands/${brand.id}`" class="mr-4 h-6 w-6">
                  <UIcon name="hugeicons:link-square-01"
                         class="text-blue-500 h-6 w-6"/>
                </NuxtLink>
              </div>
              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">قیمت کارخانه: </span>
                <span class="text-gray-500">{{product?.factory_price?.toLocaleString('en-US')}}</span>
                <span class="text-xs mr-2"> تومان </span>
              </div>
              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">قیمت بازار: </span>
                <span class="text-gray-500">{{product?.market_price?.toLocaleString('en-US')}}</span>
                <span class="text-xs mr-2"> تومان </span>
              </div>
              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">سال تولید: </span>
                <span class="text-gray-500">{{product?.jalali_year}}</span>
              </div>
              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">وضعیت: </span>
                <ProductActiveBadge :active="product.active" />
              </div>

              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">تاریخ ثبت: </span>
                <span class="text-gray-500">{{timeToAgo(product.created_at)}}</span>
              </div>

              <div class="flex justify-start items-center mt-2">
                <span class="ml-2">تاریخ بروزرسانی: </span>
                <span class="text-gray-500">{{timeToAgo(product.updated_at)}}</span>
              </div>

            </UCard>
          </div>
          <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

            <p>محصولی یافت نشد</p>

            <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت محصول" />

          </div>
        </div>

      </div>
    </div>

  </div>

</template>

<style scoped>

</style>