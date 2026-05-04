<script setup lang="ts">
const colorMode = useColorMode();
import {ref, onMounted} from 'vue'

const icon = ref('mynaui:desktop')
const items = [[
  {
    label: 'حالت تاریک',
  },
], [
  {
    label: 'بر اساس سیستم',
    icon: 'mynaui:desktop',
    click: () => {
      colorMode.preference = 'system'
      findTrueIcon()
    }
  },
  {
    label: 'روشن',
    icon: 'mynaui:sun',
    click: () => {
      colorMode.preference = 'light'
      findTrueIcon()
    }
  },
  {
    label: 'تاریک',
    icon: 'mynaui:moon',
    click: () => {
      colorMode.preference = 'dark'
      findTrueIcon()
    }
  }
]]



const findTrueIcon = () => {

  if(colorMode.preference == 'dark'){
    icon.value = 'mynaui:moon'
  }else if(colorMode.preference == 'light'){
    icon.value = 'mynaui:sun'
  }else{
    icon.value = 'mynaui:desktop'
  }
}


onMounted(() => findTrueIcon())


</script>

<template>


  <div class="h-5 w-5">

    <UDropdown :items="items" :popper="{ placement: 'bottom-start' }">

      <UTooltip text="حالت تاریک">
        <UIcon class="h-5 w-5 cursor-pointer text-gray-500" :name="icon" />
      </UTooltip>

    </UDropdown>



  </div>

</template>

<style scoped>

</style>