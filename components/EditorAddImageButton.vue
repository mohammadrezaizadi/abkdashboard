<script setup lang="ts">

import {ref, onMounted, defineEmits} from 'vue'
import { generateFileLink} from "~/utils/generateAppwriteFileLink";
import type {FileModel} from "~/types/file_model";
import {fileRepository} from "~/repository/file_repository";

const emit = defineEmits(["selectImage"])
const { database } = useAppwrite()
const fileRepo = fileRepository(database)
const fetchLoading = ref<boolean>(true)
const files = ref<FileModel[]|undefined>(undefined)
const offset = ref<number>(0)
const limit = ref<number>(15)
const page = ref<number>(1)
const total = ref<number>(0)
const moreRef = ref(null)
const refModal = ref(null)
const modalHeight = ref(0);
const formTitle = ref(undefined);
const formAlt = ref(undefined);
const imageSelected = ref<FileModel|undefined>(undefined)

const isOpenModal = ref<boolean>(false)




onMounted( async () => {
  await fetchData()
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
  const res = await fileRepo.index(offset.value, limit.value)

  console.log(res)
  if(res[0]){
    if(files.value){
      files.value.push(...res[0])
    }else{
      files.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (files.value?.length ?? 0)) || page.value == 1 && !files.value){

    await  fetchData()
  }


}

const  selectItem = async (event: any) => {

  if(event){
    imageSelected.value = event
  }

}


const  uploadedImage = async (event: any) => {

  if(event){
    imageSelected.value = event
    if(files.value){
      files.value!.unshift(  imageSelected.value as FileModel);
    }
  }

}



const  findImageUrl = ():string|null => {
  if(imageSelected.value?.file_id){
    return generateFileLink(imageSelected.value!.file_id);
  }
  return null
}


const  submitForm = async () => {

  const form = {
    src: findImageUrl(),
    alt: formAlt.value,
    title: formTitle.value
  }
  emit("selectImage", form)
  isOpenModal.value = false

}





</script>

<template>

  <div>

    <UButton variant="soft"
             @click="isOpenModal = true" label="افزودن تصویر" icon="hugeicons:image-add-02"/>

    <UModal v-model="isOpenModal"  fullscreen dir="rtl">
      <UCard ref="refModal" :ui="{
          base: 'h-full flex flex-col',
          body: {
            base: 'grow'
          }
        }" >
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold leading-6 text-gray-900 dark:text-white">
              انتخاب تصویر
              {{modalHeight}}
            </h3>
            <UTooltip text="بستن">
              <UButton color="gray" variant="ghost" icon="i-heroicons-x-mark-20-solid"
                       class="-my-1" @click="isOpenModal = false" />
            </UTooltip>
          </div>
        </template>




        <div class="grid grid-cols-12 gap-4 h-full" ref="filesBody">

          <div class="md:col-span-9 col-span-12 h-full md:order-first order-last">

            <div class="grid grid-cols-12 gap-4 overflow-y-auto ">
              <div class="md:col-span-3 col-span-12">
                <div class="aspect-video">
                  <IndexImageEditor
                      @uploaded="uploadedImage"
                      buket-id="files" :is-file-buket="true"/>
                </div>
              </div>

              <div v-if="files" v-for="item in files" :key="item.id" class="md:col-span-3 col-span-12 " >
                <div @click="selectItem(item)" class="aspect-video flex justify-center rounded-lg
                bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 cursor-pointer"
                :class="{'border-2 border-primary-500 dark:border-primary-500': item.id == imageSelected?.id , 'border border-zinc-300 dark:border-zinc-700': item.id != imageSelected?.id}">
                  <img :src="generateFileLink(item.file_id)" class="h-full" :alt="item.name"/>
                </div>
              </div>

              <div ref="moreRef" class="col-span-12 flex justify-center items-center">
                <UButton v-if="fetchLoading" loading disabled variant="ghost" />
              </div>
            </div>



          </div>

          <div class="md:col-span-3 col-span-12 flex flex-col space-y-2">
            <div>
              <div class="aspect-video flex justify-center border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">
                <img v-if="findImageUrl()" :src="findImageUrl()!" class="h-full" :alt="imageSelected?.name" />
              </div>
            </div>

            <UInput v-model="formTitle" placeholder="عنوان تصویر" />
            <UInput v-model="formAlt" placeholder="alt تصویر"/>

            <UButton @click="submitForm" label="انتخاب تصویر" class="w-full h-10 flex justify-center"/>
          </div>


        </div>



      </UCard>
    </UModal>
  </div>
</template>

<style scoped>

</style>