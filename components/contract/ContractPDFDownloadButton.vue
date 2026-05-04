<script setup lang="ts">

import {ref} from 'vue'
const fetchLoading = ref<boolean>(false)

const props = defineProps(['contract'])
async function pdfExport() {
  fetchLoading.value = true

  try {
    const res = await  $fetch(`http://create-contract-pdf.functions.appwrite.abarkhodro.ir/?contract_id=${props.contract?.id}`,
        { headers: {
            'Access-Control-Allow-Origin': 'Same-Origin',
            'crossOriginResourcePolicy': 'same-origin',
            'crossOriginOpenerPolicy': 'same-origin',
            'crossOriginEmbedderPolicy': 'require-corp',
            'contentSecurityPolicy': "default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests",
          }})
    console.log(res)
  }catch (e) {
    console.log(e)
  }

  fetchLoading.value = true
}
//:to="`http://create-contract-pdf.functions.appwrite.abarkhodro.ir/?contract_id=${props.contract?.id}`"


</script>

<template>
  <UButton
      :to="`http://create-contract-pdf.functions.appwrite.abarkhodro.ir/?contract_id=${props.contract?.id}`"
      target="_blank" download="awesome.pdf"
      label="دانلود مبایعه‌نامه"
      class="md:w-56 w-full h-14 flex justify-center mt-2"
      color="primary"
      variant="solid"
      :loading="fetchLoading"
  />
</template>

<style scoped>

</style>