<script setup lang="ts">

import {ref} from "vue";
import {useMenuItemState} from "~/composables/useMenuItemState";
import PanelMenuItem from "~/components/PanelMenuItem.vue";
const route = useRoute()
const router = useRouter()
const drawerOpen = ref(false)
const menuItems = useMenuItemState()

// Toggles drawer state
const clickItem = (path: string) => {
  drawerOpen.value = false
  router.push({path: path})
}


</script>

<template>



  <div class="flex items-center">

    <UIcon name="hugeicons:menu-11" class="h-5 w-5" @click="drawerOpen = true"/>

    <USlideover v-model="drawerOpen"  side="left" dir="rtl">

      <UCard class="flex flex-col flex-1" :ui="{ body: { base: 'flex-1' }, ring: '', divide: 'divide-y divide-gray-100 dark:divide-gray-800' }">

        <div class="">
          <PanelMenuItem v-for="item in menuItems"
                         :key="item.title" @click="clickItem(item.path)"
                         :title="item.title"
                         :path="item.path"
                         :icon="item.icon"
          />

        </div>

      </UCard>



    </USlideover>
  </div>


</template>

<style scoped>

</style>