<script setup lang="ts">

import {uploadFileRepository} from "~/repository/upload_file_repository";
const { storage} = useAppwrite()
const uploadFileRepo = uploadFileRepository(storage)
import {defineEmits, defineProps, ref} from "vue";
import {generateImageSelfieLink} from "~/utils/generateAppwriteFileLink";



const emit = defineEmits(['uploaded']);
const props = defineProps(['fileId']);

const isOpenModal = ref(false)
const fileBase64 = ref('')
const fileUploadLoading = ref<boolean>(false)

const capture = async (event:any) => {
  isOpenModal.value = false
  fileUploadLoading.value = true

  const file = await uploadFileRepo.uploadImageBase64("image_selfies", event, "image_selfie")
  fileUploadLoading.value = false
  fileBase64.value = event
  emit("uploaded", file)
}


const deleteFile = async () => {

  fileBase64.value = ''
  emit("uploaded", null)
}



</script>

<template>
  <div class="h-44 w-full relative">

    <UIcon v-if="fileBase64 && fileId" @click="deleteFile" name="hugeicons:delete-02"
           class="text-2xl text-red-500 absolute top-2 left-2 cursor-pointer"/>

    <div @click="isOpenModal = true" class="flex justify-center w-full h-full transition bg-white dark:bg-gry-700 border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">


      <UButton v-if="fileUploadLoading" loading disabled variant="ghost" />
      <img v-else-if="fileBase64" :src="fileBase64" alt="" class="h-full w-full object-contain"/>
      <img v-else-if="fileId" :src="generateImageSelfieLink(fileId)" alt="" class="h-full w-full object-contain"/>

      <div v-else class="flex items-center justify-center">
        <span class="font-medium text-gray-600 text-xs">
                برای بارگذاری عکس سلفی اینجا کلیک کنید
                </span>
      </div>
    </div>


    <UModal v-model="isOpenModal" dir="rtl">
      <UCard>
        <template #header>
          <h1>عکس سلفی</h1>
        </template>
        <div>
          <CameraImage @capture="capture"/>
        </div>

      </UCard>
    </UModal>
  </div>
</template>

<style scoped>

</style>