<script lang="ts" setup>


import {settingsRepository} from "~/repository/settings_repository";
import {ref} from "vue";
import type {AppSettings} from "~/types/app_settings";

const { functions, database } = useAppwrite()
const settingsRepo = settingsRepository(functions, database)
const appSettings = ref<AppSettings|null>(null)


onMounted( async () => {

  await fetchData()
})

async function fetchData() {
  appSettings.value = await settingsRepo.getAppSettings()
}


</script>

<template>
  <div class="bg-primary-50 dark:bg-primary-900 grid grid-cols-12 gap-4 pt-10">

    <div class="md:col-span-4 md:col-start-2 col-span-12 md:px-0 px-4 grid">
      <NuxtLink to="/" class="justify-self-center md:justify-self-start ">
        <img class="w-[200px] h-[32px]" src="/assets/images/brand-logo.svg" alt="Arian cutin logo"/>
      </NuxtLink>
      <p class="dark:text-gray-300 text-sm mt-8 mb-8">
        در سال 1398 ما شاهد یک اختلاص بزرگ در حوزه خودرو در بازار محلی بودیم.این دقیقا همان نقطه ای بود که تصور ما بر این شد تا با توسعه راهکار هایی مانع و یا باعث تزنیل در بروز اینگونه رخداد ها شویم.اواسط 1402 توسعه اپلیکیشن پنل مدیریت ابرخودرو فاز اجرایی را در پیش گرفت و در اوایل خرداد 1403 نیز به عموم عرضه شد      </p>
      <div class="flex mt-4 items-center">
        <UIcon name="i-heroicons-phone" class="w-4 h-4 ml-2" />
        <span class="dark:text-gray-300 text-sm">تلفن: 03532843000- 03532843002</span>
      </div>
      <div class="flex mt-4 items-center">
        <UIcon name="i-heroicons-at-symbol" class="w-4 h-4 ml-2" />
        <span class="dark:text-gray-300 text-sm">ایمیل: support@abarkhodro.com</span>
      </div>
    </div>

    <div class="md:col-span-2 col-span-12"></div>

    <div class="md:col-span-2 col-span-12 md:px-0 px-4 md:mt-14">
      <span class="text-primary-700 dark:text-primary-200 font-semibold">خدمات مشتریان</span>
      <ul class="mt-4">
        <li class="text-gry-500 dark:text-gray-300 hover:text-orange-500 text-sm
            dark:hover:text-orange-500 mt-1"><NuxtLink to="/online-contract-policy">شرایط ثبت مبایعه‌نامه</NuxtLink></li>
        <li class="text-gry-500 dark:text-gray-300 hover:text-orange-500 text-sm
            dark:hover:text-orange-500 mt-1"><NuxtLink to="/privacy-and-policy">قوانین و مقررات</NuxtLink></li>
      </ul>
    </div>

    <div class="md:col-span-2 col-span-12 md:px-0 px-4 md:mt-14">

      <span class="text-primary-700 dark:text-primary-200  font-semibold">با پنل مدیریت ابرخودرو</span>
      <ul class="mt-4">
        <li class="text-gry-500 dark:text-gray-300 hover:text-orange-500 text-sm
            dark:hover:text-orange-500 mt-1"><NuxtLink to="/contact-us">تماس با ما</NuxtLink></li>
        <li class="text-gry-500 dark:text-gray-300 hover:text-orange-500 text-sm
            dark:hover:text-orange-500 mt-1"><NuxtLink to="/about-us">درباره ما</NuxtLink></li>
      </ul>
    </div>


    <div class="col-span-10 md:col-start-2 md:px-0 px-4 mt-8 grid grid-cols-12 gap-4">
      <div class="md:col-span-8 col-span-12">
        <span class="text-primary-700 dark:text-primary-200 font-semibold">دانلود اپلیکیشن</span>
        <div class="flex md:flex-row flex-col gap-2 mt-4">

          <NuxtLink v-if="appSettings?.cafebazaar_download_url" :to="appSettings!.cafebazaar_download_url" target="_blank">
            <img src="/images/bazar.svg" alt="دانلود اپلیکیشن پنل مدیریت ابرخودرو از بازار">
          </NuxtLink>

          <NuxtLink v-if="appSettings?.myket_download_url" :to="appSettings!.myket_download_url" target="_blank">
            <img src="/images/myket.svg" alt="دانلود اپلیکیشن پنل مدیریت ابرخودرو از مایکت">
          </NuxtLink>

          <NuxtLink v-if="appSettings?.direct_download_url" :to="appSettings!.direct_download_url">
            <img src="/images/direct-android.svg" alt="دانلود مستقیم اپلیکیشن پنل مدیریت ابرخودرو">
          </NuxtLink>

        </div>
      </div>

      <div class="md:col-span-4 col-span-12 flex flex-row items-end">

        <a class="h-20 w-20 border-2 rounded-lg border-white dark:border-primary-500 flex justify-center items-center ml-4"
           referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=493006&Code=oWUHbHoP137xoF8Vq7xyWvB474MAQ260'>
          <img class="h-16 w-16" referrerpolicy='origin'
               src='https://trustseal.enamad.ir/logo.aspx?id=493006&Code=oWUHbHoP137xoF8Vq7xyWvB474MAQ260'
               alt="اینماد پنل مدیریت ابرخودرو" style='cursor:pointer' code='oWUHbHoP137xoF8Vq7xyWvB474MAQ260'>
        </a>

      </div>

    </div>

    <div class="col-span-12 flex justify-center items-center p-4 bg-primary-900 text-xs dark:bg-primary-800 text-primary-100 mt-8">
      <span>کلیه حقوق این پورتال محفوظ و متعلق به شرکت پنل مدیریت ابرخودرو کویر است.</span>
    </div>
  </div>
</template>

<style scoped></style>
