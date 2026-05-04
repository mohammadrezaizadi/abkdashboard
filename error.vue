<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps({
  error: Object as () => NuxtError
})
</script>

<template>
  <div class="bg-primary-100 h-screen w-full flex flex-col items-center justify-center">
    <h1 class="text-[3rem] mb-4">{{ error.statusCode }}</h1>
    <p v-if="error.statusCode == 404" class="text-[2rem] mb-4">صفحه مورد نظر پیدا نشد</p>
    <p v-else class="text-[2rem] mb-4">خطایی رخ داده است</p>
    <UButton class="h-12 w-64 flex justify-center" to="/" >برگشت به صفحه اصلی</UButton>
  </div>
</template>