<script setup lang="ts">

import {ref} from 'vue'

const props = defineProps(['inquiry'])

const text = ref<string>("نامعتبر")
const borderColor = ref<string>("border-gray-500")
const textColor = ref<string>("text-gray-500")

function convert() {

  if(props.inquiry === null){
    textColor.value = 'text-orange-500';
    borderColor.value = 'border-orange-500';
    text.value = 'فاقد استعلام';
  }

  if(props.inquiry === false){
    textColor.value = 'text-red-500';
    borderColor.value = 'border-red-500';
    text.value = 'استعلام ناموفق';
  }

  if(props.inquiry === true){
    textColor.value = 'text-green-500';
    borderColor.value = 'border-green-500';
    text.value = 'استعلام موفق';
  }
}

onMounted(() => {
  convert()
})



</script>

<template>
  <div class="flex flex-row justify-center items-center border-[2px] rounded-3xl px-2 py-1" :class="borderColor">
    <div class="w-4 h-4 border-4 rounded-3xl ml-1" :class="borderColor"></div>
    <span class="text-xs" :class="textColor">{{text}}</span>
  </div>
</template>

<style scoped>

</style>