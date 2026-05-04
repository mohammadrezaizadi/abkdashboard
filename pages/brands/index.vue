<script setup lang="ts">

import BrandsList from "~/components/BrandsList.vue";

useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - برندها',
})

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="برندها"/>


    <UButton to="/brands/create" :ui="{ rounded: 'rounded-full' }" class="h-14 w-14 fixed bottom-4 left-4
    drop-shadow flex items-center justify-center md:hidden z-10">
      <UIcon name="mynaui:plus" class="text-3xl" />
    </UButton>

    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'برندها'}]"
        />

        <UButton
            to="/brands/create"
            label="ایجاد برند جدید"
            icon="hugeicons:add-01"
        />
      </div>


      <BrandsList />


    </div>
  </div>

</template>

<style scoped>

</style>