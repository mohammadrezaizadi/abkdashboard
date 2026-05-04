<script setup lang="ts">


import VersionBadge from "~/components/VersionBadge.vue";
import PanelMenuItem from "~/components/PanelMenuItem.vue";
import {useMenuItemState} from "~/composables/useMenuItemState";
const route = useRoute()
const router = useRouter()
const menuItems = useMenuItemState()
const clickItem = async (path:string) => {
  await router.push({path: path})
}


</script>

<template>

  <aside id="logo-sidebar" class="fixed top-0 right-0 z-0 w-72 h-screen pt-20  bg-white border-l border-zinc-200
  dark:bg-zinc-900 dark:border-zinc-700" aria-label="Sidebar">
    <div class="h-full py-4 overflow-y-auto bg-no-repeat">


      <div class="px-4">
        <PanelMenuItem v-for="item in menuItems"
                       :key="item.title" @click="clickItem(item.path)"
                       :title="item.title"
                       :path="item.path"
                       :icon="item.icon"
        />
      </div>




      <div class="flex justify-center mt-8">
        <VersionBadge />
      </div>

    </div>
  </aside>


</template>

<style scoped>

</style>