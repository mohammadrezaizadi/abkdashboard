<script setup lang="ts">
import {ref} from 'vue'
const route = useRoute()


const items = ref([
    {
      title: "خانه",
      link: "/",
      icon: "hugeicons:home-02"
    },

  {
    title: "مبایعه‌نامه‌ها",
    link: "/app/contracts",
    icon: "hugeicons:note-03"
  },

  /*{
    title: "کانال",
    link: "/app/abk-channel",
    icon: "mynaui:chat"
  },*/

  {
    title: "پروفایل",
    link: "/app/mobile-profile",
    icon: "mynaui:user-hexagon"
  },
])


</script>

<template>
  <div v-if="route.path == '/app/contracts' || route.path == '/' || route.path == '/app/mobile-profile'" class="fixed bottom-0 left-0 z-50 w-full h-16 bg-white dark:bg-zinc-900 border-t border-neutral-200
   dark:border-zinc-600
   md:hidden">
    <div class="flex items-center justify-around h-full w-full font-medium text-gray-500 dark:text-gray-400">

      <NuxtLink v-for="item in items" :key="item.title" :to="item.link" class="inline-flex flex-col items-center
      justify-center px-5 group space-y-1" :class="{'text-orange-500' : item.link == route.path}">
        <UIcon :name="item.icon" class="w-6 h-6" />
      <span class="text-sm">{{item.title}}</span>
      </NuxtLink>


    </div>
  </div>

  <div v-else></div>

</template>

<style scoped>

</style>