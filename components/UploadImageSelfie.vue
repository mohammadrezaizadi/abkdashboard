<script setup lang="ts">

import {uploadFileRepository} from "~/repository/upload_file_repository";
const { storage} = useAppwrite()
const uploadFileRepo = uploadFileRepository(storage)
import {defineEmits, defineProps, ref} from "vue";
import {generateImageSelfieLink} from "~/utils/generateAppwriteFileLink";



const emit = defineEmits(['uploaded']);
const props = defineProps(['fileId']);

const fileBase64 = ref('')
const fileUploadLoading = ref<boolean>(false)

const onImageSelfieSelect = (event:any) => {
  readerFile(event.target.files[0])
}


function onDropImageSelfie(event:any) {
  readerFile(event.dataTransfer.files[0])
}


async function readerFile(file:any){
  if (file) {
    const reader = new FileReader()
    reader.onload = (e:any) => {
      fileBase64.value = e.target.result
    }
    reader.readAsDataURL(file)

    fileUploadLoading.value = true;
    const imageId = await uploadFileRepo.uploadFile("image_selfies",file)
    fileUploadLoading.value = false;
    emit('uploaded', imageId)
  }
}




function preventDefaults(e:any) {
  e.preventDefault()
}

const events = ['dragenter', 'dragover', 'dragleave', 'drop']

onMounted(() => {
  events.forEach((eventName) => {
    document.body.addEventListener(eventName, preventDefaults)
  })
})

onUnmounted(() => {
  events.forEach((eventName) => {
    document.body.removeEventListener(eventName, preventDefaults)
  })
})



</script>

<template>
  <div class="h-44 w-full" @drop.prevent="onDropImageSelfie">
    <label
        class="flex justify-center w-full h-full transition bg-white dark:bg-gry-700 border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">


      <UButton v-if="fileUploadLoading" loading disabled variant="ghost" />
      <img v-else-if="fileBase64" :src="fileBase64" alt="" class="h-full w-full object-contain"/>
      <img v-else-if="fileId" :src="generateImageSelfieLink(fileId)" alt="" class="h-full w-full object-contain"/>

      <div v-else class="flex items-center justify-center">
        <UIcon name="hugeicons:cloud-upload" class="h-6 w-6 text-gray-600 ml-2"/>
        <span class="font-medium text-gray-600 text-xs">
                انتخاب تصویر
                <span class="text-blue-600 underline">فایل‌ها</span>
                </span>
      </div>

      <input type="file" @change="onImageSelfieSelect" class="hidden" accept="image/*">
    </label>
  </div>
</template>

<style scoped>

</style>