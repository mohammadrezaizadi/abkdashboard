<script setup lang="ts">
import {ref, onMounted} from "vue";
import * as yup from "yup";
import type {FormSubmitEvent} from '#ui/types'
import type {Schema} from "yup";

import {appSettingsRepository} from "~/repository/app_settings_repository";
import type {AppSettings} from "~/types/app_settings";


useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - تنظیمات',
})

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})

const toast = useToast()
const { database } = useAppwrite()
const appSettingsRepo = appSettingsRepository(database)
const updateLoading = ref<boolean>(false)
const appSettings = ref<AppSettings|null>(null)

const schema = yup.object({
  build_number: yup.string().required('بیلدنامبر را بنویسید'),
  contract_price_without_tracking_code: yup.string().required('مبلغ را بنویسید'),
  contract_price_with_tracking_code: yup.string().required('مبلغ را بنویسید'),
})


const state = reactive({
  build_number: appSettings.value?.build_number,
  cafebazaar_download_url: appSettings.value?.cafebazaar_download_url,
  direct_download_url: appSettings.value?.direct_download_url,
  myket_download_url: appSettings.value?.myket_download_url,
  update_description: appSettings.value?.update_description,
  contact_us: appSettings.value?.contact_us,
  contract_price_without_tracking_code: appSettings.value?.contract_price_without_tracking_code,
  contract_price_with_tracking_code: appSettings.value?.contract_price_with_tracking_code,
  contract_without_tc_active: appSettings.value?.contract_without_tc_active,
  contract_with_tc_active: appSettings.value?.contract_with_tc_active,
  abk_channel_bio: appSettings.value?.abk_channel_bio,
  abk_channel_telegram_link: appSettings.value?.abk_channel_telegram_link,
  abk_channel_avatar: appSettings.value?.abk_channel_avatar,
  abk_member_count: appSettings.value?.abk_member_count,
  inquiry_conditions_amount: appSettings.value?.inquiry_conditions_amount,
  inquiry_insurance_amount: appSettings.value?.inquiry_insurance_amount,
  inquiry_civil_amount: appSettings.value?.inquiry_civil_amount,
  inquiry_infractions_amount: appSettings.value?.inquiry_infractions_amount
})





onMounted( async () => {
  await fetchData()
})



async function fetchData() {
  appSettings.value = await appSettingsRepo.get()
  state.build_number = appSettings.value?.build_number
  state.cafebazaar_download_url = appSettings.value?.cafebazaar_download_url
  state.direct_download_url = appSettings.value?.direct_download_url
  state.update_description = appSettings.value?.update_description
  state.myket_download_url = appSettings.value?.myket_download_url
  state.contact_us = appSettings.value?.contact_us
  state.contract_price_without_tracking_code = appSettings.value?.contract_price_without_tracking_code
  state.contract_price_with_tracking_code = appSettings.value?.contract_price_with_tracking_code
  state.contract_without_tc_active = appSettings.value?.contract_without_tc_active
  state.contract_with_tc_active = appSettings.value?.contract_with_tc_active
  state.abk_channel_bio = appSettings.value?.abk_channel_bio
  state.abk_channel_telegram_link = appSettings.value?.abk_channel_telegram_link
  state.abk_channel_avatar = appSettings.value?.abk_channel_avatar
  state.abk_member_count = appSettings.value?.abk_member_count
  state.inquiry_conditions_amount = appSettings.value?.inquiry_conditions_amount
  state.inquiry_insurance_amount = appSettings.value?.inquiry_insurance_amount
  state.inquiry_civil_amount = appSettings.value?.inquiry_civil_amount
  state.inquiry_infractions_amount = appSettings.value?.inquiry_infractions_amount
}


const  editorChange = async (event: any) => {
  state.update_description = event
}


const  editorContactUsChange = async (event: any) => {
  state.contact_us = event
}

const  onSubmit = async (event: FormSubmitEvent<Schema>) => {
  updateLoading.value = true
  const res = await appSettingsRepo.update(state, appSettings.value?.id ?? '')
  updateLoading.value = false
  if(res){
    toast.add({title: "تنطیمات بروز شد"})
  }else{
    toast.add({title: "مشکلی در بروزرسانی تنطیمات رخ داد.", color: "red"})
  }

}



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="تنظیمات"/>


    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'تنظیمات'}]"
        />


      </div>



      <UForm @submit="onSubmit" class="" :schema="schema" :state="state">
        <UCard class="mt-4">
          <template #header>
            <h6>لینک‌های دانلود اپلیکیشن</h6>
          </template>
          <div class="grid grid-cols-12 gap-4">

            <UFormGroup label="لینک دانلود از کافه بازار" name="cafebazaar_download_url" class="col-span-12">
              <UInput v-model="state.cafebazaar_download_url" size="md" placeholder="لینک دانلود از کافه بازار"/>
            </UFormGroup>

            <UFormGroup label="لینک دانلود مستقیم" name="direct_download_url" class="col-span-12">
              <UInput v-model="state.direct_download_url" size="md" placeholder="لینک دانلود مستقیم"/>
            </UFormGroup>

            <UFormGroup label="لینک دانلود از مایکت" name="myket_download_url" class="col-span-12">
              <UInput v-model="state.myket_download_url" size="md" placeholder="لینک دانلود از مایکت"/>
            </UFormGroup>
          </div>

          <template #footer>
            <div class="flex md:justify-end">
              <UButton :loading="updateLoading" type="submit" size="md"
                       class="h-10 md:grow-0 grow md:w-44 flex justify-center" label="ذخیره تنطیمات" />
            </div>
          </template>


        </UCard>



        <UCard class="mt-4">
          <template #header>
            <h6>تماس با ما</h6>
          </template>
          <div class="grid grid-cols-12 gap-4">

            <UFormGroup label="تماس با ابرخودرو" name="contact_us" class="col-span-12">
              <HtmlEditor v-if="state.contact_us" :init-content="state.contact_us" @change="editorContactUsChange" placeholder="تماس با ابرخودرو" />
            </UFormGroup>

          </div>

          <template #footer>
            <div class="flex md:justify-end">
              <UButton :loading="updateLoading" type="submit" size="md"
                       class="h-10 md:grow-0 grow md:w-44 flex justify-center" label="ذخیره تنطیمات" />
            </div>
          </template>


        </UCard>


        <UCard class="mt-4">

          <template #header>
            <h6>اطلاعات بروزرسانی</h6>
          </template>

          <div class="grid grid-cols-12 gap-4">
            <UFormGroup label="بیلدنامبر اپلیکیشن" name="build_number" class="col-span-12">
              <UInput v-model="state.build_number" size="md" placeholder="بیلدنامبر اپلیکیشن"/>
            </UFormGroup>

            <UFormGroup label="توضیحات بروزرسانی" name="update_description" class="col-span-12">
              <HtmlEditor v-if="state.update_description" :init-content="state.update_description" @change="editorChange" placeholder="توضیحات بروزرسانی" />
            </UFormGroup>
          </div>

          <template #footer>
            <div class="flex md:justify-end">
              <UButton :loading="updateLoading" type="submit" size="md"
                       class="h-10 md:grow-0 grow md:w-44 flex justify-center" label="ذخیره تنطیمات" />
            </div>
          </template>


        </UCard>

        <UCard class="mt-4">

          <template #header>
            <h6>اطلاعات مبایعه‌نامه (تومان)</h6>
          </template>

          <div class="grid grid-cols-12 gap-4">

            <UFormGroup label="مبلغ ایجاد مبایعه نامه با کد رهگیری" name="contract_price_with_tracking_code" class="col-span-12">
              <UInput v-model="state.contract_price_with_tracking_code" type="number" size="md" placeholder="مبلغ ایجاد مبایعه نامه با کد رهگیری"/>
            </UFormGroup>

            <UFormGroup label="فعال بودن مبایعه نامه با کد رهگیری" name="contract_with_tc_active" class="col-span-12">
              <UCheckbox v-model="state.contract_with_tc_active" placeholder="فعال بودن مبایعه نامه با کد رهگیر"/>
            </UFormGroup>

            <UFormGroup label="مبلغ ایجاد مبایعه نامه بدون کد رهگیری" name="contract_price_without_tracking_code" class="col-span-12">
              <UInput v-model="state.contract_price_without_tracking_code" type="number" size="md" placeholder="مبلغ ایجاد مبایعه نامه بدون کد رهگیری"/>
            </UFormGroup>

            <UFormGroup label="فعال بودن مبایعه نامه بدون کد رهگیری" name="contract_with_tc_active" class="col-span-12">
              <UCheckbox v-model="state.contract_without_tc_active" placeholder="فعال بودن مبایعه نامه بدون کد رهگیر"/>
            </UFormGroup>


          </div>

          <template #footer>
            <div class="flex md:justify-end">
              <UButton :loading="updateLoading" type="submit" size="md"
                       class="h-10 md:grow-0 grow md:w-44 flex justify-center" label="ذخیره تنطیمات" />
            </div>
          </template>


        </UCard>




        <UCard class="mt-4">

          <template #header>
            <h6>هزینه استعلام‌ها (تومان)</h6>
          </template>

          <div class="grid grid-cols-12 gap-4">

            <UFormGroup label="مبلغ استعلام ثبت احوال" name="inquiry_civil_amount" class="col-span-12">
              <UInput v-model="state.inquiry_civil_amount" type="number" size="md" placeholder="مبلغ استعلام ثبت احوال"/>
            </UFormGroup>

            <UFormGroup label="مبلغ استعلام خلافی با جزییات" name="inquiry_infractions_amount" class="col-span-12">
              <UInput v-model="state.inquiry_infractions_amount" type="number" size="md" placeholder="مبلغ استعلام خلافی با جزییات"/>
            </UFormGroup>

            <UFormGroup label="مبلغ استعلام سوابق خودرو با تایید مالک" name="inquiry_conditions_amount" class="col-span-12">
              <UInput v-model="state.inquiry_conditions_amount" type="number" size="md" placeholder="مبلغ استعلام سوابق خودرو با تایید مالک"/>
            </UFormGroup>

            <UFormGroup label="مبلغ استعلام بیمه" name="inquiry_insurance_amount" class="col-span-12">
              <UInput v-model="state.inquiry_insurance_amount" type="number" size="md" placeholder="مبلغ استعلام بیمه"/>
            </UFormGroup>



          </div>

          <template #footer>
            <div class="flex md:justify-end">
              <UButton :loading="updateLoading" type="submit" size="md"
                       class="h-10 md:grow-0 grow md:w-44 flex justify-center" label="ذخیره تنطیمات" />
            </div>
          </template>


        </UCard>


        <UCard class="mt-4">

          <template #header>
            <h6>اطلاعات کانال (نمایشگاه) ابرخودرو</h6>
          </template>

          <div class="grid grid-cols-12 gap-4">

            <UFormGroup label="تعداد عضو" name="abk_member_count" class="col-span-12">
              <UInput v-model="state.abk_member_count" type="number" size="md" placeholder="تعداد عضو"/>
            </UFormGroup>

            <UFormGroup label="لینک تلگرام" name="abk_channel_telegram_link" class="col-span-12">
              <UInput v-model="state.abk_channel_telegram_link" size="md" placeholder="لینک تلگرام"/>
            </UFormGroup>


            <UFormGroup label="توضیحات بایو" name="abk_channel_bio" class="col-span-12">
              <UTextarea v-model="state.abk_channel_bio" placeholder="توضیحات بایو"/>
            </UFormGroup>

          </div>

          <template #footer>
            <div class="flex md:justify-end">
              <UButton :loading="updateLoading" type="submit" size="md"
                       class="h-10 md:grow-0 grow md:w-44 flex justify-center" label="ذخیره تنطیمات" />
            </div>
          </template>


        </UCard>

      </UForm>


    </div>
  </div>

</template>

<style scoped>

</style>