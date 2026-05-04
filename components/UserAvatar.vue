<script setup lang="ts">
import type {User} from "~/types/user";
import {generateProfileImageIdLink} from "~/utils/generateAppwriteFileLink";

const userSession = useCookie<User|null>("userSession")
</script>

<template>
  <img v-if="userSession?.image_id"
       :src="generateProfileImageIdLink(userSession?.image_id)"
       class="w-full h-full rounded-3xl object-cover bg-no-repeat" alt="profile icon">

  <div v-else class="bg-primary-200 dark:bg-primary-900 w-full h-full rounded-full flex justify-center items-center">
    <UIcon name="mynaui:user" class="text-3xl p-2 text-primary-600 dark:text-primary-400" />
  </div>
</template>

<style scoped>

</style>