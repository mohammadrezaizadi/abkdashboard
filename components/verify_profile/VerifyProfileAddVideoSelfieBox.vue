<script setup >

import {uploadFileRepository} from "~/repository/upload_file_repository";
const { storage} = useAppwrite()
const uploadFileRepo = uploadFileRepository(storage)
import {defineEmits, defineProps, ref} from "vue";



const emit = defineEmits(['uploaded']);
const props = defineProps(['fileId']);

const isOpenModal = ref(false)
const fileVideo = ref(undefined)
const fileUploadLoading = ref(false)
const recordedVideo = ref(null)
const record = async (event) => {

  isOpenModal.value = false
  fileUploadLoading.value = true
  const fileId = await uploadFileRepo.uploadVideo("video_selfies", event)
  fileUploadLoading.value = false
  fileVideo.value = event
  recordedVideo.value = URL.createObjectURL(event)
  emit("uploaded", fileId)
}


const deleteFile = async () => {

  fileVideo.value = undefined
  recordedVideo.value = undefined
  emit("uploaded", null)
}



</script>

<template>
  <div class="h-44 w-full relative">

    <UIcon v-if="fileVideo && fileId" @click="deleteFile" name="hugeicons:delete-02"
           class="text-2xl text-red-500 absolute top-2 left-2 cursor-pointer"/>

    <div @click="isOpenModal = true" class="flex justify-center w-full h-full transition bg-white dark:bg-gry-700 border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">


      <UButton v-if="fileUploadLoading" loading disabled variant="ghost" />
      <video v-else-if="recordedVideo" :src="recordedVideo" controls class="aspect-video"></video>
      <img v-else-if="fileId" :src="generateVideoSelfieLink(fileId)" alt="" class="h-full w-full object-contain"/>

      <div v-else class="flex items-center justify-center">
        <span class="font-medium text-gray-600 text-xs">
                برای بارگذاری ویديو سلفی اینجا کلیک کنید
                </span>
      </div>
    </div>


    <UModal v-model="isOpenModal" dir="rtl">
      <UCard>
        <template #header>
          <h1>ویديو سلفی</h1>
        </template>
        <div>
          <CameraVideo @record="record" />
        </div>

      </UCard>
    </UModal>
  </div>
</template>

<style scoped>

</style>