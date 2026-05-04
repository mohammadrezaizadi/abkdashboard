<script setup lang="ts">

useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - محصولات',
})

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="محصولات"/>


    <UButton to="/brands" :ui="{ rounded: 'rounded-full' }" class="h-14 w-14 fixed bottom-4 left-4
    drop-shadow flex items-center justify-center md:hidden z-10">
      <UIcon name="mynaui:plus" class="text-3xl" />
    </UButton>

    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'محصولات'}]"
        />

        <UButton
            to="/brands"
            label="ایجاد محصول جدید"
            icon="hugeicons:add-01"
        />
      </div>


      <ProductsList />


    </div>
  </div>

</template>

<style scoped>

</style>