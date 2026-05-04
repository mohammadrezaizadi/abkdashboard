<script setup lang="ts">

import {ref, defineEmits, defineProps} from 'vue'
import {uploadFileRepository} from "~/repository/upload_file_repository";
const { storage } = useAppwrite()
const uploadFileRepo = uploadFileRepository(storage)
const toast = useToast()
const emit = defineEmits(["setSignatureId"])
const props = defineProps(["fileId"])
const tabItems = ref([{
  slot: 'paint',
  label: 'رسم امضا',
  disabled: false,
}, {
  slot: 'upload',
  label: 'بارگذاری تصویر امضا',
  disabled: false,
}])

const isOpenModal = ref<boolean>(false)
const activeTab = ref('paint')
const uploadLoading = ref(false)
const fileBase64 = ref('')
const paintSignatureBase64 = ref('')
const selectSignatureBase64 = ref('')

function onChangeTab (index: number) {
  const item = tabItems.value[index]
  activeTab.value = item.slot
}



const onImageSignatureSelect = (event:any) => {
  readerFile(event.target.files[0])
}



function onDrop(event:any) {
  readerFile(event.dataTransfer.files[0])
}



function readerFile(file:any) {
  if (file) {
    const reader = new FileReader()
    reader.onload = (e:any) => {
      selectSignatureBase64.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}





async function uploadSignature() {

  if(paintSignatureBase64.value || selectSignatureBase64.value){

    isOpenModal.value = false

    uploadLoading.value = true

    let input = paintSignatureBase64.value;
    fileBase64.value = paintSignatureBase64.value
    if(activeTab.value == "upload"){
      input = selectSignatureBase64.value;
      fileBase64.value = selectSignatureBase64.value
    }


    for(const item of tabItems.value){
      item.disabled = true
    }
    const uploadedFile = await uploadFileRepo.uploadImageBase64("signatures", input, "signature")
    uploadLoading.value = false
    if(uploadedFile){
      emit("setSignatureId", uploadedFile)
    }else {
      for(const item of tabItems.value){
        item.disabled = false
      }
      toast.add({ title: 'خطایی رخ داده است. لطفا مجددا تلاش کنید.' , color: 'red'})
    }

  }else{
    toast.add({ title: 'لطفا امضای خود را رسم کنید یا تصویر امضای خود را انتخاب کنید.' , color: 'red'})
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




const deleteFile = () => {
  fileBase64.value = ''
  paintSignatureBase64.value = ''
  selectSignatureBase64.value = ''
  emit("setSignatureId", null)
}


</script>

<template>
  <div class="h-44 w-full relative">

    <UIcon v-if="fileBase64 && fileId" @click="deleteFile" name="hugeicons:delete-02"
           class="text-2xl text-red-500 absolute top-2 left-2 cursor-pointer"/>

    <div @click="isOpenModal = true" class="flex justify-center w-full h-full transition bg-white dark:bg-gry-700 border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">


      <UButton v-if="uploadLoading" loading disabled variant="ghost" />
      <img v-else-if="fileBase64" :src="fileBase64" alt="" class="h-full w-full object-contain"/>
      <img v-else-if="fileId" :src="generateSignatureLink(fileId)" alt="" class="h-full w-full object-contain"/>

      <div v-else class="flex items-center justify-center">
        <span class="font-medium text-gray-600 text-xs">
                برای بارگذاری تصویر امضا اینجا کلیک کنید
                </span>
      </div>
    </div>


    <UModal v-model="isOpenModal" dir="rtl">
      <UCard>
        <template #header>
          <h1>تصویر امضا</h1>
        </template>
        <div>
          <p>
            لطفا در باکس زیر امضا خود را رسم کنید یا تصویر امضا خود را بارگذاری کنید
          </p>
          <UTabs  :items="tabItems" @change="onChangeTab">

            <template #upload="{ item }">

              <div class="h-64" @drop.prevent="onDrop">
                <label
                    class="flex justify-center w-full h-full px-4 transition bg-white dark:bg-gry-700 border-2
              border-gray-300 dark:border-gray-500 border-dashed
              rounded-md appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">

                  <img v-if="selectSignatureBase64" :src="selectSignatureBase64" alt=""/>
                  <span v-else class="flex flex-col items-center justify-center">
              <span class="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span class="font-medium text-gray-600">
                انتخاب تصویر امضا
                <span class="text-blue-600 underline">فایل‌ها</span>
            </span>
              </span>



            </span>
                  <input type="file" @change="onImageSignatureSelect" class="hidden" accept="image/*">
                </label>
              </div>

            </template>








            <template #paint="{ item }">

              <div>
                <CanvasPaint  @update:paint-base64="paintSignatureBase64 = $event"/>
              </div>

            </template>
          </UTabs>

          <UButton :loading="uploadLoading"
                   @click="uploadSignature"
                   type="submit" class="button-elevation w-full h-12 text-center flex justify-center mt-3"
                   label="ثبت امضا"
          />
        </div>

      </UCard>
    </UModal>
  </div>
</template>

<style scoped>

</style>