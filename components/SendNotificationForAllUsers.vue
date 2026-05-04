<script setup lang="ts">


import {ref, defineProps} from 'vue'
import {notificationRepository} from "~/repository/notification_repository";
const toast = useToast()
const { functions } = useAppwrite()
const notificationRepo = notificationRepository(functions)
const props = defineProps(['title', 'body', 'image', 'metadata'])


const isOpenModal = ref<boolean>(false)
const loading = ref(false)


const  onSubmit = async () => {
  loading.value = true
  const res = await notificationRepo.sendAll(props.title ?? "", props.body ?? '', props.image, props.metadata)
  loading.value = false
  if(res){
    toast.add({title: "نوتفیکیشن ارسال شد"})
    isOpenModal.value = false
  }else{
    toast.add({title: "مشکلی در ارسال نوتفیکیشن رخ داد.", color: "red"})
  }

}

</script>

<template>
  <div class="w-6 h-6">
    <UTooltip text="ارسال نوتفیکیشن">
      <UIcon @click="isOpenModal = true" name="hugeicons:message-notification-01" class="w-6 h-6 text-gray-500 hover:text-green-500 cursor-pointer" />
    </UTooltip>


    <UModal v-model="isOpenModal" dir="rtl">
      <UCard>
        <template #header>
          <div class="flex items-center justify-start">
            <UIcon name="hugeicons:message-notification-01" class="w-6 h-6 text-gray-500 ml-4" />
            <span>ارسال نوتفیکیشن</span>
          </div>
        </template>


        <div>
          <p class="mb-4">آیا از ارسال این نوتفیکیشن مطمعن هستید؟</p>
          <span >عنوان</span>
          <p class="mb-4 text-sm text-gray-500">{{title}}</p>
          <span>توضیح</span>
          <p class="text-sm text-gray-500">{{body}}</p>
        </div>

        <template #footer>
          <div class="flex justify-end">
            <UButton @click="isOpenModal = false" label="انصراف" size="xl" color="gray" variant="outline" class="ml-4"/>
            <UButton :loading="loading" @click="onSubmit" label="ارسال نوتفیکیشن"  size="xl" color="green"/>
          </div>
        </template>
      </UCard>
    </UModal>


  </div>
</template>

<style scoped>

</style>