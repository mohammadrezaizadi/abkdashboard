<script setup lang="ts">
import {defineProps, ref, onMounted} from 'vue'
import {UserVerificationStatusEnums} from "~/enums/user_verification_status_enums";

const props = defineProps(['status'])


const statusClasses = ref('bg-gray-500 text-white px-2')
const title = ref('تکمیل نشده')



onMounted(() =>{


  switch (props.status) {
    case UserVerificationStatusEnums.accept:
      statusClasses.value = 'bg-green-500 text-white px-2'
      title.value = "تایید شده"
      break

    case UserVerificationStatusEnums.reject:
      statusClasses.value = 'bg-red-500 text-white px-2'
      title.value = "رد شده"
      break

    case UserVerificationStatusEnums.pending:
      statusClasses.value = 'bg-blue-500 text-white px-2'
      title.value = "در انتطار بررسی"
      break

    default:
      statusClasses.value = 'bg-gray-500 text-white px-2'
      title.value = "تکمیل نشده"
      break
  }

})






</script>

<template>
<span class="py-1 rounded-lg text-xs"
      :class="statusClasses">{{title}}</span>
</template>

<style scoped>

</style>