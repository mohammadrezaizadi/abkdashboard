<script setup lang="ts">


import {ref, defineProps, defineEmits} from 'vue'
import {brandRepository} from "~/repository/brand_repository";
const toast = useToast()
const { database } = useAppwrite()
const brandRepo = brandRepository(database)
const props = defineProps(['documentId'])
const emit = defineEmits(['afterDelete'])


const isOpenModal = ref<boolean>(false)
const deleteLoading = ref(false)


const  onSubmit = async () => {
  deleteLoading.value = true
  const res = await brandRepo.delete(props.documentId)
  deleteLoading.value = false
  if(res){
    toast.add({title: "برند حذف شد"})
    emit("afterDelete", props.documentId)
  }else{
    toast.add({title: "مشکلی در حذف برند رخ داد.", color: "red"})
  }

}

</script>

<template>
  <div class="w-6 h-6">
    <UTooltip text="حذف">
      <UIcon @click="isOpenModal = true" name="hugeicons:delete-02" class="w-6 h-6 text-gray-500 hover:text-red-500 cursor-pointer" />
    </UTooltip>


    <UModal v-model="isOpenModal" dir="rtl">
      <UCard>
        <template #header>
          <div class="flex items-center justify-start">
            <UIcon name="hugeicons:delete-02" class="w-6 h-6 text-gray-500 ml-4" />
            <span>حذف برند</span>
          </div>
        </template>


        <div>
          <p>آیا از حذف برند مطمعن هستید؟</p>
        </div>

        <template #footer>
          <div class="flex justify-end">
            <UButton @click="isOpenModal = false" label="انصراف" size="xl" color="gray" variant="outline" class="ml-4"/>
            <UButton :loading="deleteLoading" @click="onSubmit" label="حذف برند"  size="xl" color="red"/>
          </div>
        </template>
      </UCard>
    </UModal>


  </div>
</template>

<style scoped>

</style>