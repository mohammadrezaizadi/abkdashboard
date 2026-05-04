<script lang="ts" setup>

import {useUserStore} from "~/stores/userStore";
import {onMounted} from "vue"
const userStore = useUserStore()

const fetchUser = async () => {
  await userStore.fetchData()
}

onMounted(async () => {

  await fetchUser()
})

</script>

<template dir="rtl">
  <NuxtLoadingIndicator />
  <div class="dark:bg-zinc-800" dir="rtl">

    <slot />


    <UNotifications dir="rtl" />

  </div>

</template>

<style scoped></style>
