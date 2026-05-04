<script lang="ts" setup>

import type {User} from "~/types/user";
import { object, string, type InferType } from 'yup'
import type { FormSubmitEvent } from '#ui/types'
import DatePickerModal from "~/components/DatePickerModal.vue";
import {defineEmits} from "vue";

const props = defineProps(['initState'])

const userSession = useCookie<User|null>("userSession")
const emit = defineEmits(['completed']);
const schema = object({
  national_code: string().length(10, 'کد ملی باید ۱۰ رقمی باشد').required('کد ملی را وارد کنید'),
  birth_date: string().required('تاریخ تولد را وارد کنید').length(10, "تاریخ تولد اشتباه است")
})


type Schema = InferType<typeof schema>

const state = reactive({
  national_code: props.initState?.national_code,
  birth_date: props.initState?.birth_date
})



async function onSubmit (event: FormSubmitEvent<Schema>) {
  emit("completed", state)
}

</script>

<template>

  <UForm  @submit="onSubmit" class=" flex md:m-0 md:mt-8 m-4" :schema="schema" :state="state">
    <UCard class="w-full rounded-3xl">

      <template #header>
        <h1>مشخصات</h1>
      </template>

      <div class="grid grid-cols-12 gap-4">
        <div class="md:col-span-6 md:col-start-4 col-span-12 flex flex-col space-y-4">

          <div>
            <UFormGroup label="شماره موبایل" name="mobile">
              <UInput :value="userSession?.mobile" disabled size="md" placeholder="شماره موبایل"/>
            </UFormGroup>
          </div>
          <div>
            <UFormGroup label="کد ملی" name="national_code">
              <UInput v-model="state.national_code" size="md" placeholder="کد ملی"/>
            </UFormGroup>
          </div>
          <UFormGroup label="تاریخ تولد" name="birth_date" >
            <DatePickerModal @completed="state.birth_date = $event" label="تاریخ تولد" :initValue="state.birth_date"/>
          </UFormGroup>
        </div>
      </div>



      <template #footer>
        <div class="flex md:justify-end">
          <UButton type="submit" size="md" class="h-10 md:grow-0 grow md:w-24 flex justify-center" label="ادامه" />
        </div>
      </template>


    </UCard>
  </UForm>


</template>

<style scoped></style>
