<script lang="ts" setup>

import CountPendingUsers from "~/components/charts/CountPendingUsers.vue";
import CountUsers from "~/components/charts/CountUsers.vue";
import CountPendingChangePasswords from "~/components/charts/CountPendingChangePasswords.vue";
import CountAllDocuments from "~/components/charts/CountAllDocuments.vue";
import SumTransactions from "~/components/charts/SumTransactions.vue";

useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - داشبورد',
})


definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})


</script>

<template>
  <div class="md:pt-0 pt-16 pb-16">

    <AppBar class="md:hidden block"/>


    <div class="col-span-12 grid grid-cols-12 gap-4">

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountPendingUsers />
      </div>

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountPendingChangePasswords />
      </div>

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountUsers />
      </div>


      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountAllDocuments collection="users" name="تعداد کل کاربران" icon="hugeicons:user-multiple-02"/>
      </div>


      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountAllDocuments collection="circulars" name="تعداد کل بخشنامه‌ها" icon="hugeicons:note-05"/>
      </div>


      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountAllDocuments collection="articles" name="تعداد کل خبرها" icon="hugeicons:news"/>
      </div>

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountAllDocuments collection="brands" name="تعداد کل برندها" icon="hugeicons:car-01"/>
      </div>

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountAllDocuments collection="products" name="تعداد کل محصولات (خودروها)" icon="hugeicons:product-loading"/>
      </div>

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <CountAllDocuments collection="contracts" name="تعداد کل مبایعه‌نامه‌ها" icon="hugeicons:note-03"/>
      </div>

      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <SumTransactions icon="hugeicons:note-03"/>
      </div>


      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <ChartsChartCountDaily :title="'کاربران'" :collection="'users'" :color="'#f43f5e'"/>
      </div>
      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <ChartsChartCountDaily :title="'مبایعه‌نامه‌ها'" :collection="'contracts'" :color="'#22c55e'"/>
      </div>
      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <ChartsChartCountDaily :title="'اخبار'" :collection="'articles'" :color="'#525FE1'"/>
      </div>
      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <ChartsChartCountDaily :title="'بخشنامه‌ها'" :collection="'circulars'" :color="'#F86F03'"/>
      </div>
      <div class="md:col-span-4 col-span-12 md:px-0 px-4">
        <ChartsChartCountDaily :title="'بروزرسانی قیمت خودروها'" :collection="'products'" :color="'#cb03f8'" :use-updated-at="true"/>
      </div>


    </div>


  </div>
</template>

<style scoped></style>
