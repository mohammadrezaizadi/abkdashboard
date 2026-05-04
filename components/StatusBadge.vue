<script setup lang="ts">
import {defineProps, ref, onMounted} from 'vue'

const props = defineProps(['status'])


const statusClasses = ref('bg-gray-300 text-gray-700')
const title = ref('نامشخص')



onMounted(() =>{


  switch (props.status){
    case 'published':
      statusClasses.value = 'bg-green-500 text-white'
      title.value = "منتشر شده"
      break
    case 'rejected' || 'reject':
      statusClasses.value = 'bg-red-500 text-white'
      title.value = "رد شده"
      break
    case 'drafted':
      statusClasses.value = 'bg-blue-500 text-white'
      title.value = "پیش‌نویس"
      break

    case 'accept' || 'accepted':
      statusClasses.value = 'bg-green-500 text-white'
      title.value = "تایید شده"
      break

    case 'fail':
      statusClasses.value = 'bg-red-500 text-white'
      title.value = "خطا"
      break

    default:
      statusClasses.value = 'bg-gray-300 text-gray-700'
      title.value = "نامشخص"
        break
  }


})






</script>

<template>
<span class="px-1 py-0.5 rounded-lg text-xs"
      :class="statusClasses">{{title}}</span>
</template>

<style scoped>

</style>