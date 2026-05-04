<script setup lang="ts">

</script>

<template>
  <div class="m-4">
    <UCard>

    <div class="flex justify-center items-center flex-col">
      <div class="h-14 w-14 border-2 border-primary-500 rounded-xl flex items-center justify-center">
        <UIcon name="hugeicons:security-wifi" class="text-3xl text-primary-500"/>
      </div>
      <p class="mt-4">در حال بررسی اطلاعات هویتی</p>
      <p class="mt-4">اطلاعات شما توسط کارشناسان پنل مدیریت ابرخودرو در حال بررسی است. نتیجه بررسی از طریق پیامک اعلام خواهد شد. لطفا شکیبا باشید.</p>
      <UButton to="/app/profile" size="md" class="h-10 mt-2" label="بازگشت به پروفایل" />
    </div>
    </UCard>
  </div>
</template>

<style scoped>

</style>