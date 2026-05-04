<script setup lang="ts">
import {ref, defineProps, defineEmits} from 'vue'
import {uploadFileRepository} from "~/repository/upload_file_repository";
import {fileRepository} from "~/repository/file_repository";
import moment from "moment";
const { storage, database } = useAppwrite()
const uploadFileRepo = uploadFileRepository(storage)
const fileRepo = fileRepository(database)
const toast = useToast()
const props = defineProps(["buketId", "initImageUrl", "isFileBuket"])
const emit = defineEmits(["uploaded"])
const uploading = ref<boolean>(false)
const base64 = ref<string|undefined>(undefined)
const fileName = ref<string|undefined>(undefined)
const fileMime = ref<string|undefined>(undefined)
const fileSize = ref<number|undefined>(undefined)

function onDrop(event:any) {
  afterSelect(event.target.files[0])
}



const onImageSelect = (event:any) => {
  afterSelect(event.target.files[0])
}



const afterSelect = (file:any) => {

  const reader = new FileReader()
  reader.onload = (e:any) => {
    base64.value = e.target.result
    fileName.value = file.name
    fileMime.value = file.type
    fileSize.value = file.size
  }
  reader.readAsDataURL(file)

  setTimeout(uploadFiles, 500);


}

const uploadFiles = async () => {
  if(base64.value){
    uploading.value = true
    const res = await uploadFileRepo.uploadImageBase64(props.buketId,
        base64.value, fileName.value ?? "image",)


    if(props.isFileBuket === true){
      const form = {
        name: fileName.value,
        size: fileSize.value,
        mime: fileMime.value,
        file_id: res,
        created_at: moment().format('YYYY-MM-DD HH:mm:ss'),
        updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
      }
      const fileRes = await  fileRepo.create(form)
      fileName.value = undefined
      fileSize.value = undefined
      fileMime.value = undefined
      base64.value = undefined

      if(fileRes){

        emit("uploaded", fileRes)
      }else{
        toast.add({title: `خطایی در بارگذاری تصویر رخ داد.`, color: "red"})
      }

    }else{

      if(res){
        emit("uploaded", res)
      }else{
        toast.add({title: `خطایی در بارگذاری تصویر رخ داد.`, color: "red"})
      }
    }




    uploading.value = false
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


  <div @drop.prevent="onDrop" class="w-full h-full">
    <label
        class="flex justify-center w-full h-full transition bg-white dark:bg-gry-700 border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none relative">
      <img v-if="base64" :src="base64" alt="image" class="object-contain rounded-xl">
      <img v-else-if="initImageUrl" :src="initImageUrl" alt="image" class="object-contain rounded-xl">

                <span v-else class="flex flex-col justify-center items-center space-x-2">
                   <UIcon name="hugeicons:cloud-upload" class="text-xl"/>
                   <span class="text-xs">افزودن تصویر</span>
                   <span class="text-blue-600 underline text-xs">فایل‌ها</span>
                </span>
      <input type="file" @change="onImageSelect" multiple class="hidden" accept="image/*">

      <div v-if="uploading" class="w-full h-full flex flex-col items-center justify-center
                bg-black/50 absolute rounded-xl">
        <UButton loading color="black" />
        <span class="text-xs text-white">در حال بارگذاری</span>
      </div>
    </label>

  </div>

</template>

<style scoped>

</style>