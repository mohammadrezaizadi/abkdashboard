<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {brandRepository} from "~/repository/brand_repository";
import {generateFileLink} from "~/utils/generateAppwriteFileLink";
import type {Brand} from "~/types/brand";

const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)




const fetchLoading = ref<boolean>(true)
const childrenCount = ref<number|undefined>(undefined)
const brand = ref<Brand|null>(null)



useSeoMeta({
  title: `پنل مدیریت ابرخودرو - برند`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})




onMounted( async () => {
  await fetchBrand()
})


async function fetchBrand() {
  fetchLoading.value = true
  brand.value = await brandRepo.get(route.params.id.toString())

  fetchLoading.value = false

}



async  function refresh() {
  brand.value = null
  await fetchBrand()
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
      <h1 class="text-xl">برند</h1>
      <span class="w-6"></span>
    </div>



    <div class="flex md:justify-between justify-end md:mt-0 mt-16">

      <UBreadcrumb
          class="md:block hidden mb-4"
          divider="/"
          :links="[{ label: 'برندها', to: '/brands' },{ label: 'نمایش برند' }]"
      />





      <div class="md:ml-0 ml-4 flex">
        <UTooltip text="ویرایش">
          <NuxtLink :to="`/brands/${brand?.id}/edit`" class="w-6 h-6 mx-2">
            <UIcon name="hugeicons:pencil-edit-02" class="w-6 h-6 text-gray-500 hover:text-blue-500 cursor-pointer"/>                </NuxtLink>
        </UTooltip>

        <DeleteSingleBrand :document-id="brand?.id" @afterDelete="afterDelete" />
      </div>

    </div>



    <div class="w-full md:pt-4 ">

      <div class="grid grid-cols-12 ">

        <div v-if="fetchLoading" class="md:col-span-12 col-span-12 grid grid-cols-12">
          <div class="col-span-12 grid grid-cols-12 gap-8 md:mt-4">

            <div class="md:col-span-12 col-span-12 md:p-0 p-4">
              <USkeleton class="h-8 w-full" />
              <USkeleton class="h-8 w-full mt-4" />
            </div>

          </div>
        </div>


        <div v-else class="md:col-span-12 col-span-12 grid grid-cols-12">

          <div v-if="brand" class="col-span-12">
            <div class="md:overscroll-x-none overflow-x-auto hide-scroll-bar p-1">
              <div class="md:w-full w-[60rem] mt-4 ">
                <UCard class="md:m-0 m-4">
                  <div class="flex items-center">
                    <div class="basis-1/12"><span>تصویر</span></div>
                    <div class="basis-2/12"><span>نام فارسی</span></div>
                    <div class="basis-2/12"><span>نام انگلیسی</span></div>
                    <div class="basis-2/12"><span>وضعیت نمایش</span></div>
                    <div class="basis-2/12"><span>اولویت نمایش</span></div>
                    <div class="basis-1/12"><span>برند مهم</span></div>
                    <div class="basis-2/12 flex items-center justify-center"><span>کاور</span></div>
                  </div>
                  <UDivider class="my-4"/>
                  <div class="flex items-center">
                    <div class="basis-1/12">
                      <div class="w-12 h-12 bg-primary-500 dark:bg-gray-900 rounded">
                        <img v-if="brand.logo"
                             class="aspect-square object-contain cursor-pointer rounded-lg"
                             :src="generateFileLink(brand.logo)"
                             :alt="brand.fa_name">
                      </div>
                    </div>
                    <div class="basis-2/12"><span>{{brand.fa_name}}</span></div>
                    <div class="basis-2/12"><span>{{brand.en_name}}</span></div>
                    <div class="basis-2/12">
                      <BrandActiveBadge :active="brand.active"/>
                    </div>
                    <div class="basis-2/12"><span>{{brand.priority ?? 'آخر'}}</span></div>
                    <div class="basis-1/12">
                      <UIcon v-if="brand.famous" name="hugeicons:checkmark-circle-02" class="text-green-500 text-xl"/>
                    </div>
                    <div class="basis-2/12 flex items-center justify-center">
                      <div class="w-12 h-12 bg-primary-500 dark:bg-gray-900 rounded">
                        <img v-if="brand.cover"
                             class="aspect-square object-contain cursor-pointer rounded-lg"
                             :src="generateFileLink(brand.cover)"
                             :alt="brand.fa_name">
                      </div>
                    </div>
                  </div>
                </UCard>
              </div>
            </div>


            <div class="mt-8 md:px-0 px-4 flex justify-between md:flex-row flex-col md:space-y-0 space-y-2">

              <UButton v-if="!brand?.parent_id" :to="`/brands/create?parentId=${brand?.id}`"
                       :label="`ایجاد زیرمجموعه برای ${brand?.fa_name}`"
                       icon="hugeicons:plus-sign-square"/>

              <UButton v-if="brand?.parent_id" :to="`/products/create?brandId=${brand?.id}`"
                       :label="`ایجاد محصول برای ${brand?.fa_name}`"
                       icon="hugeicons:plus-sign-square"/>
            </div>

            <div v-if="!brand?.parent_id" class="mt-8 md:px-0 px-4">
              <h3>زیرمجموعه‌های {{brand?.fa_name}}</h3>
            </div>


            <div v-if="brand?.parent_id" class="mt-8 md:px-0 px-4">
              <h3>محصولات {{brand?.fa_name}}</h3>
            </div>

            <BrandsList  v-if="!brand?.parent_id" :parent-id="brand.id"/>
            <ProductsList  v-if="brand?.parent_id" :parent-id="brand.id"/>

          </div>
          <div v-else class="col-span-12 flex flex-col justify-center items-center h-96">

            <p>برندی یافت نشد</p>

            <UButton size="lg" class="mt-4" @click="refresh" label="تلاش مجدد در دریافت برند" />

          </div>
        </div>

      </div>
    </div>

  </div>

</template>

<style scoped>

</style>