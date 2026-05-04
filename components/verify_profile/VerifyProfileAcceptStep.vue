<script setup lang="ts">

import {defineEmits, defineProps, ref} from "vue";
import UserRegistryInquiries from "~/components/inquiries/UserRegistryInquiries.vue";
import type {CivilRegistry} from "~/types/civil_registry";
import UserShahkarInquiries from "~/components/inquiries/UserShahkarInquiries.vue";
import type {Shahkar} from "~/types/shahkar";

const emit = defineEmits(['completed', 'backStep', 'nextStep']);
const props = defineProps(['userCivilForm', 'userShahkarForm']);


const civilRegistry = ref<CivilRegistry|null>(null)
const shahkar = ref<Shahkar|null>(null)


const completedFetchUserCivil = (event:any) => {
  civilRegistry.value = event.value
}
const completedFetchUserShahkar = (event:any) => {
  shahkar.value = event.value
}


const submitForm = () => {
  emit("nextStep")
}



</script>

<template>
  <div class=" flex md:m-0 md:mt-8 m-4">
    <UCard class="w-full rounded-3xl">

      <template #header>
        <h1>تایید استعلام‌ها</h1>
      </template>

      <div>
        <UserRegistryInquiries :form="userCivilForm" @completed-fetch="completedFetchUserCivil"/>
        <UserShahkarInquiries :form="userShahkarForm" @completed-fetch="completedFetchUserShahkar" class="mt-8"/>

      </div>



      <template #footer>
        <div class="flex md:justify-end">
          <UButton @click="emit('backStep')" label="قبلی" color="white" variant="solid" class="h-10 w-24 flex justify-center"/>
          <UButton :disabled="civilRegistry?.matched != true || shahkar?.matched != true"
                   @click="submitForm" size="md" class="h-10 md:grow-0 grow md:w-24 flex justify-center mr-4" label="ادامه" />
        </div>
      </template>


    </UCard>
  </div>
</template>

<style scoped>

</style>