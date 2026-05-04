<script setup lang="ts">
import {defineProps, ref, onMounted} from 'vue'
import {UserChangePasswordStatusEnums} from "~/enums/user_change_password_status_enums";

const props = defineProps(['status'])


const statusClasses = ref('bg-gray-500 text-white px-2')
const title = ref('اقدامی نکرده')



onMounted(() =>{


  switch (props.status) {
    case UserChangePasswordStatusEnums.accept:
      statusClasses.value = 'bg-green-500 text-white px-2'
      title.value = "تایید شده"
      break

    case UserChangePasswordStatusEnums.reject:
      statusClasses.value = 'bg-red-500 text-white px-2'
      title.value = "رد شده"
      break

    case UserChangePasswordStatusEnums.pending:
      statusClasses.value = 'bg-blue-500 text-white px-2'
      title.value = "در انتطار بررسی"
      break

    default:
      statusClasses.value = 'bg-gray-500 text-white px-2'
      title.value = "اقدامی نکرده"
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