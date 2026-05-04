<script setup lang="ts">


import {ref, defineProps} from 'vue'
import {notificationRepository} from "~/repository/notification_repository";
import * as yup from "yup";
import type {FormSubmitEvent} from "#ui/types";
const toast = useToast()
const { functions } = useAppwrite()
const notificationRepo = notificationRepository(functions)
const props = defineProps(['token', 'metadata'])


const isOpenModal = ref<boolean>(false)
const loading = ref(false)


const schema = yup.object({
  title: yup.string().required('عنوان پیام را بنویسید'),
  body: yup.string().required('متن پیام را بنویسید'),
})

type Schema = yup.InferType<typeof schema>

const state = reactive({
  title: undefined,
  body: undefined,
})



const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  loading.value = true
  const res = await notificationRepo.sendSingle(props.token ?? "", state.title ?? "", state.body ?? "", undefined, props.metadata)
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
      <UForm @submit="onSubmit" :schema="schema" :state="state">
        <UCard>
          <template #header>
            <div class="flex items-center justify-start">
              <UIcon name="hugeicons:message-notification-01" class="w-6 h-6 text-gray-500 ml-4" />
              <span>ارسال نوتفیکیشن</span>
            </div>
          </template>


          <div>
            <UFormGroup label="عنوان پیام" name="title">
              <UInput v-model="state.title" size="md" placeholder="عنوان پیام"/>
            </UFormGroup>

            <UFormGroup label="متن پیام" name="body">
              <UTextarea v-model="state.body" size="md" placeholder="متن پیام"/>
            </UFormGroup>

          </div>

          <template #footer>
            <div class="flex justify-end">
              <UButton @click="isOpenModal = false" label="انصراف" size="xl" color="gray" variant="outline" class="ml-4"/>
              <UButton :loading="loading" @click="onSubmit" label="ارسال نوتفیکیشن"  size="xl" color="green"/>
            </div>
          </template>
        </UCard>
      </UForm>

    </UModal>


  </div>
</template>

<style scoped>

</style>