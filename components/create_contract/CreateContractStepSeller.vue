<script setup lang="ts">


import type { FormError, FormErrorEvent, FormSubmitEvent } from '#ui/types'
import {object, string} from "yup";
import {useCreateContractState} from "~/composables/create_contract/useCreateContractState";

const contract = useCreateContractState()

const state = reactive({
  mobile: contract.value?.seller_mobile,
  nationalCode: contract.value?.seller_national_code,
  postalCode: contract.value?.seller_postal_code,
  birthDate: contract.value?.seller_birth_date,
})

const schema = object({
  mobile: string().required("موبایل فروشنده را وارد کنید").length(11, "شماره موبایل باید ۱۱ رقم باشد"),
  nationalCode: string().required("گد ملی فروشنده را وارد کنید").length(10, "کد ملی باید ۱۰ رقم باشد"),
  postalCode: string().required("گد پستی فروشنده را وارد کنید").length(10, "کد پستی باید ۱۰ رقم باشد"),
  birthDate: string().required("تاریخ تولد فروشنده را وارد کنید"),
})

async function onSubmit (event: FormSubmitEvent<any>) {
  contract.value.seller_mobile = state.mobile
  contract.value.seller_national_code = state.nationalCode
  contract.value.seller_birth_date = state.birthDate
  contract.value.seller_postal_code = state.postalCode
}

async function onError (event: FormErrorEvent) {
  const element = document.getElementById(event.errors[0].id)
  element?.focus()
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}


</script>

<template>
  <div class="grid grid-cols-12 md:mx-0 mx-4 md:my-12 my-8">
    <div class="md:col-span-8 md:col-start-3 col-span-12">

      <UForm :state="state" class="space-y-4" @submit="onSubmit" @error="onError" :schema="schema">

        <UCard class="rounded-3xl">
          <template #header>
            <h1>مشخصات فروشنده</h1>
          </template>

          <div class="flex flex-col space-y-4">
            <UFormGroup label="شماره موبایل فروشنده" name="mobile">
              <UInput v-model="state.mobile" size="xl" />
            </UFormGroup>

            <UFormGroup label="کد ملی فروشنده" name="nationalCode">
              <UInput v-model="state.nationalCode" type="number" size="xl"/>
            </UFormGroup>

            <UFormGroup label="تاریخ تولد فروشنده" name="birthDate">
              <UInput v-model="state.birthDate" size="xl"/>
            </UFormGroup>

            <UFormGroup label="کد پستی فروشنده" name="postalCode">
              <UInput v-model="state.postalCode" type="number" size="xl"/>
            </UFormGroup>

          </div>


          {{contract}}

          <template #footer>
            <div class="flex justify-end">
              <UButton type="submit" size="xl" class="md:w-auto w-full flex justify-center" label="ادامه" trailing-icon="mynaui:chevron-left"/>
            </div>
          </template>
        </UCard>
      </UForm>
    </div>
  </div>

</template>

<style scoped>

</style>