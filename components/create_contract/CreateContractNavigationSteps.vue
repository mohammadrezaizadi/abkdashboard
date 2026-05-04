<script setup lang="ts">
import {useCreateContractStepsState} from "~/composables/create_contract/useCreateContractStepsState";

const createContractSteps = useCreateContractStepsState()


</script>

<template>

  <div class="grid grid-cols-12 md:mx-0 mx-4">

    <div class="md:col-span-8 md:col-start-3 col-span-12 overscroll-x-none overflow-x-scroll hide-scroll-bar  flex">

      <div class="flex flex-nowrap snap-x">
        <div v-for="step in createContractSteps" :key="step.title"
             class="ml-1 flex flex-col justify-center items-center p-2 rounded-xl space-y-2 cursor-pointer snap-center"
             :class="{'bg-primary-900 text-white' : step.completed, '': !step.completed }">

          <div class="h-2 md:w-44 w-36 rounded-xl"
               :class="{'bg-white' : step.completed, 'bg-gray-200 dark:bg-gray-600' : !step.completed}"></div>

          <p class="text-sm">{{step.title}}</p>

        </div>
      </div>

    </div>
  </div>

</template>

<style scoped>

</style>