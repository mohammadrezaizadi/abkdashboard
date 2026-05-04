<script setup lang="ts">

import {defineProps, defineEmits} from 'vue'

const route = useRoute()
const props = defineProps(['title', 'icon', 'path'])
const emit = defineEmits(['click'])




</script>

<template>
  <NuxtLink @click="emit('click')" class="flex items-center p-2 text-gray-900 rounded-lg
            dark:text-white group cursor-pointer"
            :class="{'bg-gray-100 dark:bg-gray-800 hover:bg-gray-100 hover:dark:bg-gray-700' : route.path === path,
             'hover:bg-gray-100 dark:hover:bg-gray-800' : route.path != path}">
    <UIcon :name="icon" class="w-6 h-6" :class="{'text-primary-500': route.path === path, 'text-gray-500': route.path != path}"/>
    <span class="mr-6">{{title}}</span>
  </NuxtLink>
</template>

<style scoped>

</style>