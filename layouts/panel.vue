<script lang="ts" setup>

import PanelSideBar from "~/components/PanelSideBar.vue";

import {useUserStore} from "~/stores/userStore";
import {onMounted} from "vue"
const userStore = useUserStore()

const fetchUser = async () => {
  await userStore.fetchData()
}

onMounted(() => fetchUser())

</script>

<template dir="rtl">
  <NuxtLoadingIndicator />
  <div class="bg-primary-50/50 dark:bg-zinc-800" dir="rtl">

    <AppBar class="md:block hidden" />
    <PanelSideBar class="md:block hidden"/>
    <div class="md:mr-72 md:mt-[4.7rem] mt-0 md:px-8 md:py-8">
      <slot />
    </div>

    <UNotifications dir="rtl" />

  </div>
</template>

<style scoped></style>
