<script setup lang="ts">

import {ref, onMounted} from 'vue'
import {brandRepository} from "~/repository/brand_repository";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import moment from "moment";
import {generateFileLink} from "~/utils/generateAppwriteFileLink";
import type {Brand} from "~/types/brand";
const toast = useToast()
const route = useRoute()
const router = useRouter()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)


const updateLoading = ref(false)
const parent = ref<Brand|null>(null)

useSeoMeta({
  title: `پنل مدیریت ابرخودرو - ایجاد برند جدید`,
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})


onMounted(() =>{
  if(route.query.parentId){
    fetchParentData(route.query.parentId.toString())
  }
})

const fetchParentData = async (parentId:string) => {
  parent.value = await brandRepo.get(parentId)
  state.parent_id = parent.value?.id
}



const schema = yup.object({
  en_name: yup.string().required('عنوان انگلیسی را بنویسید'),
  fa_name: yup.string().required('عنوان فارسی را بنویسید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  en_name: undefined,
  fa_name: undefined,
  logo: undefined,
  cover: undefined,
  famous: false,
  active: true,
  parent_id: parent.value?.id,
  priority: undefined,
  created_at: moment().format('YYYY-MM-DD HH:mm:ss'),
  updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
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
  const res = await brandRepo.create(state)
  updateLoading.value = false
  if(res){
    toast.add({title: "برند ایجاد شد"})
  }else{
    toast.add({title: "مشکلی در ایجاد برند رخ داد.", color: "red"})
  }

}


</script>

<template>


  <div>

    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">ایجاد برند جدید</h1>
      <span class="w-6"></span>
    </div>



    <UBreadcrumb
        class="md:block hidden mb-4"
        divider="/"
        :links="[{ label: 'برندها', to: '/articles' },{ label: 'ایجاد برند جدید' }]"
    />



    <div  class="grid grid-cols-12 gap-8 mt-14">

      <UForm @submit="onSubmit" :schema="schema" :state="state" class="col-span-12" >
        <UCard class="md:m-0 m-4">

          <template #header>
            <span>ایجاد برند جدید</span>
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

            </div>

          </div>

          <template #footer>
            <UButton type="submit" :loading="updateLoading" label="ایجاد برند" size="lg"/>
          </template>

        </UCard>
      </UForm>



    </div>

  </div>

</template>

<style scoped>

</style>