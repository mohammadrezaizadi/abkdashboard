<script setup lang="ts">
import {ref} from "vue";
import ConfirmContractModalOTPStep from "~/components/contract/ConfirmContractModalOTPStep.vue";
import ConfirmContractModalSignatureStep from "~/components/contract/ConfirmContractModalSignatureStep.vue";
const tabs = [
    {
  label: 'ثبت امضا',
  },
  {
  label: 'ثبت کد تایید',
  }
]

const isOpen = ref(false)
const confirmContractForm = ref({
  modal_step: 0,
  otp: '',
  contract_id: '',
  signature: '',
  person: ''
})


const props = defineProps(["contract"])
const emit = defineEmits(["confirmContract"])



function openModal() {
  confirmContractForm.value.modal_step = 0
  isOpen.value = true
}


function setSignatureId(id:string) {
  confirmContractForm.value.signature = id
  confirmContractForm.value.modal_step = 1
}



function submitConfirmContract() {
  emit("confirmContract")
  isOpen.value = false

}



</script>

<template >

  <div>

    <UButton  @click="openModal"
              class="h-12 w-full my-4 text-center flex justify-center"
              label="ثبت امضا و تایید پیامکی"/>

    <UModal v-model="isOpen" dir="rtl" prevent-close>
      <UCard class="w-full">
        <template #header>
          <div class="flex items-center justify-between">

            <h3 class="text-base font-semibold leading-6 text-gray-900 dark:text-white">تایید مبایعه‌نامه با پیامک و امضا الکترونیکی</h3>
            <UButton color="gray" variant="ghost" icon="i-heroicons-x-mark-20-solid" class="-my-1" @click="isOpen = false" />
          </div>

        </template>


        <ul class="flex mb-4">
          <li v-for="(tab, index) in tabs" :key="tab.label" class="list-none flex items-center">
            <UAvatar
                :alt="(index + 1 ).toString()"
                :ui="{
          background: confirmContractForm.modal_step >= index ? 'bg-primary-500 dark:bg-primary-400' : undefined,
          placeholder: confirmContractForm.modal_step >= index  ? 'text-white dark:text-gray-900' : 'group-hover:text-gray-700 dark:group-hover:text-gray-200'
        }"
                size="xs"
            />
            <p class="text-xs mr-2" :class="{'text-primary-500' : confirmContractForm.modal_step >= index}">{{tab.label}}</p>
            <span v-if="(index+1) < tabs.length" class="w-8 h-1 rounded-full bg-gray-300 dark:bg-gray-700 mx-2" />
          </li>
        </ul>


        <ConfirmContractModalSignatureStep v-if="confirmContractForm.modal_step == 0"
        @set-signature-id="setSignatureId"/>
        <ConfirmContractModalOTPStep v-if="confirmContractForm.modal_step == 1"
                                     :contract="props.contract"
                                     @submit-confirm-contract="submitConfirmContract" :confirm-contract-form="confirmContractForm" />


      </UCard>
    </UModal>
  </div>

</template>



<style scoped>

</style>