<script setup lang="ts">
import type {User} from "~/types/user";

const userSession = useCookie<User|null>("userSession")

</script>

<template>
  <NuxtLink v-if="userSession?.id" to="/app/profile" class="flex p-2 text-gray-900 rounded-lg dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 ">
    <div class="w-12 h-12 cursor-pointer">
      <UserAvatar />
    </div>

    <div class="mr-2 flex flex-col justify-center cursor-pointer">
      <h3>{{userSession?.first_name}} {{userSession?.last_name}}</h3>
      <p class="text-xs text-gray-500 text-right" dir="ltr">{{userSession?.mobile}}</p>
    </div>
  </NuxtLink>

  <div v-else ></div>
</template>

<style scoped>

</style>