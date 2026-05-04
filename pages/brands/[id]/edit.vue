<script setup lang="ts">

import {onMounted, ref} from 'vue'
import {brandRepository} from "~/repository/brand_repository";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import moment from "moment";
import {generateFileLink} from "~/utils/generateAppwriteFileLink";
import type {Brand} from "~/types/brand";

const route = useRoute()
const toast = useToast()
const router = useRouter()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)


const brand = ref<Brand|null>(null)
const parent = ref<Brand|null>(null)

const updateLoading = ref(false)
const fetchLoading = ref(true)

useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ویرایش برند`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})






onMounted( async () => {
  await fetchData()
  if(route.query.parentId){
    await fetchParentData(route.query.parentId.toString())
  }
})



const fetchParentData = async (parentId:string) => {
  parent.value = await brandRepo.get(parentId)
  state.parent_id = parent.value?.id
}


async function fetchData() {
  fetchLoading.value = true
  brand.value = await brandRepo.get(route.params.id.toString())
  state.en_name = brand.value?.en_name
  state.fa_name = brand.value?.fa_name
  state.logo = brand.value?.logo
  state.cover = brand.value?.cover
  state.famous = brand.value?.famous
  state.active = brand.value?.active == undefined ? true : brand.value?.active
  state.priority = brand.value?.priority
  state.parent_id = brand.value?.parent_id
  state.created_at = brand.value?.created_at != null ? moment(brand.value?.created_at, 'YYYY-MM-DD HH:mm:ss').format('YYYY-MM-DD HH:mm:ss') : moment().format('YYYY-MM-DD HH:mm:ss')
  state.updated_at = moment().format('YYYY-MM-DD HH:mm:ss')

  fetchLoading.value = false

  if(state.parent_id){
    await fetchParentData(state.parent_id)
  }

}



async  function refresh() {
  brand.value = null
  await fetchData()
}


const schema = yup.object({
  en_name: yup.string().required('عنوان انگلیسی را بنویسید'),
  fa_name: yup.string().required('عنوان فارسی را بنویسید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  en_name: brand.value?.en_name,
  fa_name: brand.value?.fa_name,
  logo: brand.value?.logo,
  cover: brand.value?.cover,
  famous: brand.value?.famous,
  active: brand.value?.active == undefined ? true : brand.value?.active,
  priority: brand.value?.priority,
  parent_id: parent.value?.parent_id,
  created_at: parent.value?.created_at,
  updated_at: parent.value?.updated_at,
})



const  uploadedLogo = async (event: any) => {
  state.logo = event
}

const  uploadedCover = async (event: any) => {
  state.cover = event
}



const  findCoverUrl = ():string|null => {
  if(state.cover){
    return generateFileLink(state.cover!);
  }
  return null
}


const  findLogoUrl = ():string|null => {
  if(state.logo){
    return generateFileLink(state.logo!);
  }
  return null
}


const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await brandRepo.update(state, brand.value?.id)
  updateLoading.value = false
  if(res){
    toast.add({title: "برند بروزرسانی شد"})
  }else{
    toast.add({title: "مشکلی در بروزرسانی برند رخ داد.", color: "red"})
  }
}


</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ویرایش برند</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'برندها', to: '/articles' },{ label: 'ویرایش برند' }]"
    />



    <div  class="grid grid-cols-12 gap-8 mt-14">

      <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
        <UCard class="md:m-0 m-4">

          <template #header>
            <span>ویرایش برند</span>
          </template>


          <div class="grid grid-cols-12 md:gap-8 gap-4">

            <div class="md:col-span-6 col-span-12 flex flex-col space-y-4 md:order-first order-last md:mb-0 mb-4">

              <UFormGroup label="لوگو" name="logo">
                <div class="h-32 aspect-video">
                  <IndexImageEditor
                      @uploaded="uploadedLogo"
                      buket-id="files"
                      :init-image-url="findLogoUrl()"/>
                </div>
              </UFormGroup>


              <UFormGroup label="کاور" name="cover">
                <div class="h-32 aspect-video">
                  <IndexImageEditor
                      @uploaded="uploadedCover"
                      buket-id="files"
                      :init-image-url="findCoverUrl()"/>
                </div>
              </UFormGroup>


              <UFormGroup v-if="parent" label="برند پدر">
                <UInput :disabled="true" :value="parent?.fa_name" size="md" placeholder="برند پدر"/>
              </UFormGroup>

              <UFormGroup label="عنوان برند فارسی" name="fa_name">
                <UInput v-model="state.fa_name" size="md" placeholder="عنوان برند فارسی"/>
              </UFormGroup>

              <UFormGroup label="عنوان برند انگلیسی" name="en_name">
                <UInput v-model="state.en_name" size="md" placeholder="عنوان برند انگلیسی"/>
              </UFormGroup>

              <UFormGroup label="اولیت نمایش در لیست" name="priority">
                <UInput type="number" v-model="state.priority" size="md" placeholder="اولیت نمایش در لیست"/>
              </UFormGroup>

              <UFormGroup label="برند مهم" name="famous">
                <UToggle v-model="state.famous" size="md" placeholder="برند مهم"/>
              </UFormGroup>

              <UFormGroup label="وضعیت نمایش" name="active">
                <UToggle v-model="state.active" size="md" placeholder="وضعیت نمایش"/>
              </UFormGroup>

              <UFormGroup label="تاریخ بروزرسانی" name="updated_at">
                <UInput type="datetime-local" v-model="state.updated_at" size="md" placeholder="تاریخ بروزرسانی" />
              </UFormGroup>

              <UFormGroup label="تاریخ ایجاد" name="created_at">
                <UInput type="datetime-local" v-model="state.created_at" size="md" placeholder="تاریخ ایجاد"/>
              </UFormGroup>


            </div>

          </div>

          <template #footer>
            <UButton type="submit" :loading="updateLoading" label="ویرایش برند" size="lg"/>
          </template>

        </UCard>
      </UForm>



    </div>

  </div>

</template>

<style scoped>

</style>