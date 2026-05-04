<script setup lang="ts">
import {defineProps, ref, onMounted} from 'vue'

const props = defineProps(['active'])


const statusClasses = ref('bg-green-500 text-white')
const title = ref('فعال')



onMounted(() =>{


  if(props.active === false){
    statusClasses.value = 'bg-red-500 text-white'
    title.value = "غیر فعال"
  }

})






</script>

<template>
<span class="px-1 py-0.5 rounded-lg text-xs"
      :class="statusClasses">{{title}}</span>
</template>

<style scoped>

</style>