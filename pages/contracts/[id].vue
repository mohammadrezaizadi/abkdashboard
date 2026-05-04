<script lang="ts" setup>

import {ref} from 'vue'
import ConfirmContractModal from "~/components/contract/ConfirmContractModal.vue";
import moment from 'jalali-moment';
import {contractRepository} from "~/repository/contract_repository";
import type {User} from "~/types/user";
import type {Contract} from "~/types/contract";
import ContractPDFDownloadButton from "~/components/contract/ContractPDFDownloadButton.vue";

const { functions, database } = useAppwrite()
const contractRepo = contractRepository(functions, database)
const route = useRoute()
const userSession = useCookie<User|null>("userSession")
const fetchContractLoading = ref(false)
const contract = ref<Contract|null>(null)

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})
useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - مبایعه نامه الکترونیکی',
})


onMounted( async () => {

  await fetchContract()
})




async function fetchContract() {
  fetchContractLoading.value = true
  contract.value = await contractRepo.getWithId(route.params.id)
  fetchContractLoading.value = false
  await fetchPolicy()
}

function convertDate(date:string) {

  return moment(date).locale('fa').format('YYYY/MM/DD HH:mm:ss');
}





</script>

<template>

  <div>
    <div class="mobile-appbar-fixed md:hidden flex justify-between items-center px-4">
      <NuxtLink @click="$router.back()">
        <UIcon name="mynaui:chevron-right" class="h-6 w-6" />
      </NuxtLink>
      <h1 class="text-xl">مبایعه‌نامه الکترونیکی</h1>
      <span class="w-6"></span>
    </div>

    <div class="md:mt-0 mt-20">
      <UBreadcrumb
          class="md:block hidden mb-4"
          divider="/"
          :links="[{ label: 'مبایعه نامه‌ها', to: '/app/contracts' },{ label: 'نمایش مبایعه‌نامه' }]"
      />




      <!----- loading ------>
      <div v-if="fetchContractLoading" class="mt-8 md:p-0 p-4">
        <UCard class="rounded-3xl">
          <div class="h-96 flex flex-col justify-center items-center">
            <UButton loading loading-icon="mynaui:spinner-one" variant="link" size="xl" />
            <p>در حال دریافت اطلاعات مبایعه‌نامه</p>
          </div>
        </UCard>
      </div>



      <!----- loading stop ------>
      <div v-else>


        <!----- find contract ------>
        <div v-if="contract"  class="grid grid-cols-12 gap-6 mt-8 h-auto items-start md:m-0 m-4" >

          <div class="md:col-span-8 col-span-12 md:order-first order-last " ref="pdfSection">
            <UCard class="rounded-3xl">
              <template #header>
                <div class="flex flex-row justify-between items-center">

                  <img class="h-[32px] hidden md:block" src="/assets/images/brand-logo.svg" alt="پنل مدیریت ابرخودرو"/>

                  <h3 class="font-extrabold text-lg">مبایعه نامه الکترونیکی</h3>

                  <div class="flex flex-col items-center">
                    <span class="text-sm">کد رهگیری</span>
                    <span class="text-blue-500">{{contract.tracking_code ?? ''}}</span>
                  </div>

                </div>
              </template>



              <UCard class="rounded-2xl bg-gray-50">
                <h4 class="text-primary-500 text-lg">اطلاعات فروشنده</h4>
                <div v-if="contract?.seller_inquiry_result" class="grid md:grid-cols-3 grid-cols-1">
                  <div class="mt-2">
                    <span class="text-sm font-normal">نام: </span>
                    <span class="text-sm text-gray-500 dark:text-gray-400 font-normal">{{contract?.seller_inquiry_result.first_name ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">نام خانوادگی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.seller_inquiry_result.last_name ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">نام پدر: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.seller_inquiry_result.father_name ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">کد ملی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.seller_inquiry_result.national_code ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">تاریخ تولد: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.seller_inquiry_result.birth_date ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">شماره موبایل: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.seller_mobile ?? ''}}</span>
                  </div>
                </div>

              </UCard>


              <UCard class="rounded-2xl bg-gray-50 mt-6">
                <h4 class="text-primary-500 text-lg">اطلاعات خریدار</h4>
                <div v-if="contract?.buyer_inquiry_result" class="grid md:grid-cols-3 grid-cols-1">
                  <div class="mt-2">
                    <span class="text-sm font-normal">نام: </span>
                    <span class="text-sm text-gray-500 font-normal dark:text-gray-400">{{contract?.buyer_inquiry_result.first_name ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">نام خانوادگی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.buyer_inquiry_result.last_name ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">نام پدر: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.buyer_inquiry_result.father_name ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">کد ملی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.buyer_inquiry_result.national_code ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">تاریخ تولد: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.buyer_inquiry_result.birth_date ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">شماره موبایل: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{contract?.buyer_mobile ?? ''}}</span>
                  </div>
                </div>

              </UCard>


              <UCard class="rounded-2xl bg-gray-50 mt-6">
                <h4 class="text-primary-500 text-lg">اطلاعات وسیله نقلیه</h4>
                <div v-if="contract?.car_inquiry_result" class="grid md:grid-cols-2 grid-cols-1">
                  <div class="mt-2">
                    <span class="text-sm font-normal">نوع وسیله نقلیه: </span>
                    <span class="text-sm text-gray-500 font-normal dark:text-gray-400">{{ contract?.car_inquiry_result?.usage_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">برند و مدل: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_inquiry_result?.system_field ?? ''}} - {{ contract?.car_inquiry_result?.type_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">سال تولید: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_inquiry_result?.model_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">رنگ: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_inquiry_result?.main_color_field ?? ''}}-{{ contract.car_inquiry_result?.second_color_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">ظرفیت: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_inquiry_result?.capacity_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">شماره موتور: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_inquiry_result?.engine_number_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">شماره شاسی: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_inquiry_result?.chassis_number_field ?? ''}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">شماره VIN: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400" dir="ltr">{{ contract?.car_inquiry_result?.vin_number_field ?? ''}}-877</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">وضعیت رنگ: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{findContractCarBodyConditionName(contract?.car_body_condition)}}</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">وضعیت موتور: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{findContractCarMotorConditionName(contract?.car_motor_condition)}}</span>
                  </div>


                  <div class="mt-2">
                    <span class="text-sm font-normal">کد ملی مالک: </span>
                    <span class="text-sm font-normal text-gray-500 dark:text-gray-400">{{ contract?.car_owner_national_code ?? ''}}</span>
                  </div>

                  <div class="mt-2 flex">
                    <span class="text-sm font-normal">پلاک: </span>
                    <div class="w-52 mr-1">
                      <PlaqueShow :plaque="contract?.car_plaque"/>
                    </div>
                  </div>

                </div>

              </UCard>


              <UCard class="rounded-2xl bg-gray-50 mt-6">
                <h4 class="text-primary-500 text-lg">مبلغ کل معامله و شرایط پرداخت</h4>
                <div class="grid md:grid-cols-2 grid-cols-1">
                  <div class="mt-2">
                    <span class="text-sm font-normal">مبلغ کل: </span>
                    <span class="text-sm text-gray-500 font-normal">{{contract?.amount?.toLocaleString('en-US') ?? ''}} تومان</span>
                  </div>

                  <div class="mt-2">
                    <span class="text-sm font-normal">روش پرداخت: </span>
                    <span class="text-sm font-normal text-gray-500 ">{{findContractPaymentTypeName(contract?.payment_type)}}</span>
                  </div>

                  <div class="mt-2 col-span-2">
                    <span class="text-sm font-normal">توضیحات شرایط پرداخت: </span>
                    <span class="text-sm font-normal text-gray-500">{{ contract?.payment_description ?? ''}}</span>
                  </div>
                </div>

              </UCard>


              <UCard class="rounded-2xl bg-gray-50 mt-6">
                <h4 class="text-primary-500 text-lg">اسناد و مدارک ضمیمه شده</h4>
                <div class="grid md:grid-cols-2 grid-cols-1 mt-2">

                  <span class="text-sm">مدرکی بارگذاری نشده است</span>

                </div>

              </UCard>



              <div class="grid md:grid-cols-2 grid-cols-1 gap-6 mt-6">
                <UCard  class="rounded-3xl bg-gray-50" v-if="contract?.seller_accepted_contract_at">
                  <template #header>
                    <h3>تایید مبایعه‌نامه توسط فروشنده</h3>
                  </template>
                  <p class="text-sm">
                    <span>این مبایعه نامه توسط فروشنده (</span>
                    <span>{{contract?.seller_inquiry_result?.first_name ?? ''}} {{contract?.seller_inquiry_result?.last_name ?? ''}}</span>
                    <span>) امضا و تایید شده است.</span>
                  </p>
                  <div class="flex flex-row mt-4">
                    <div class="basis-1/2 text-sm">

                      <div class="aspect-video" v-if="contract?.seller_signature">
                        <img :src="generateSignatureLink(contract?.seller_signature)" alt="امضا فروشنده">
                      </div>
                    </div>
                    <div class="basis-1/2 flex flex-col items-center justify-center text-sm">
                      <p>کد تایید</p>
                      <p>{{contract?.seller_otp}}</p>
                    </div>
                  </div>
                  <div class="flex flex-row justify-between text-sm mt-4">
                    <p>تاریخ تایید</p>
                    <p dir="ltr" v-if="contract?.seller_accepted_contract_at">{{convertDate(contract?.seller_accepted_contract_at)}}</p>
                  </div>
                </UCard>


                <UCard v-if="contract?.buyer_accepted_contract_at"  class="rounded-3xl bg-gray-50" >
                  <template #header>
                    <h3>تایید مبایعه‌نامه توسط خریدار</h3>
                  </template>
                  <p class="text-sm">
                    <span>این مبایعه نامه توسط خریدار (</span>
                    <span>{{contract?.buyer_inquiry_result?.first_name ?? ''}} {{contract?.buyer_inquiry_result?.last_name ?? ''}}</span>
                    <span>) امضا و تایید شده است.</span>
                  </p>
                  <div class="flex flex-row mt-4">
                    <div class="basis-1/2 text-sm">
                      <div class="aspect-video" v-if="contract?.buyer_signature">
                        <img :src="generateSignatureLink(contract?.buyer_signature)" alt="امضا خریدار">
                      </div>
                    </div>
                    <div class="basis-1/2 flex flex-col items-center justify-center text-sm">
                      <p>کد تایید</p>
                      <p>{{contract?.buyer_otp}}</p>
                    </div>
                  </div>
                  <div class="flex flex-row justify-between text-sm mt-4">
                    <p>تاریخ تایید</p>
                    <p dir="ltr" v-if="contract?.buyer_accepted_contract_at">{{convertDate(contract?.buyer_accepted_contract_at)}}</p>
                  </div>
                </UCard>





              </div>






            </UCard>

            <div class="md:col-span-4 col-span-12 mt-4" v-if="contract?.seller_accepted_contract_at
      && contract?.buyer_accepted_contract_at">
              <ContractPDFDownloadButton :contract="contract"/>
            </div>
          </div>


          <div class="md:col-span-4 col-span-12 grid grid-cols-1 gap-6">


            <UAlert
                v-if="contract?.seller_accepted_contract_at"
                icon="i-heroicons-check"
                class="rounded-2xl"
                color="green"
                variant="soft"
                title="تایید فروشنده"
                description="مبایعه‌نامه توسط فروشنده تایید شد."
            />

            <UAlert
                v-if="!contract?.seller_accepted_contract_at &&
              (normalizeIranianPhoneNumber(userSession?.mobile)
              != normalizeIranianPhoneNumber(contract?.seller_mobile))"
                class="rounded-2xl"
                icon="i-heroicons-clock"
                color="blue"
                variant="soft"
                title="در انتطار تایید فروشنده"
                description="مبایعه‌نامه هنوز توسط فروشنده تایید نشده است."
            />


            <UCard class="rounded-3xl" v-if="!contract?.seller_accepted_contract_at &&
          (normalizeIranianPhoneNumber(userSession?.mobile) == normalizeIranianPhoneNumber(contract?.seller_mobile))">
              <template #header>
                <h3>تایید مبایعه‌نامه توسط فروشنده</h3>
              </template>

              <UAlert
                  class="rounded-2xl"
                  icon="i-heroicons-command-line"
                  color="cyan"
                  variant="soft"
                  title="تایید مبایعه‌نامه"
                  :description="`مبایعه‌نامه با کد رهگیری ${contract?.tracking_code} برای شما ایجاد شده است. جهت تکمیل مبایعه‌نامه نیازمند تایید پیامکی و امضای الکترونیکی شما است.`"
              />

              <div class="flex flex-col">
                <ConfirmContractModal  v-if="contract" :contract="contract" @confirm-contract="fetchContract"/>
              </div>
            </UCard>




            <UAlert
                v-if="contract?.buyer_accepted_contract_at"
                class="rounded-2xl"
                icon="i-heroicons-check"
                color="green"
                variant="soft"
                title="تایید خریدار"
                description="مبایعه‌نامه توسط خریدار تایید شد."
            />


            <UAlert
                v-if="!contract?.buyer_accepted_contract_at &&
              (normalizeIranianPhoneNumber(userSession?.mobile)
              != normalizeIranianPhoneNumber(contract?.buyer_mobile))"
                class="rounded-2xl"
                icon="i-heroicons-clock"
                color="blue"
                variant="soft"
                title="در انتطار تایید خریدار"
                description="مبایعه‌نامه هنوز توسط خریدار تایید نشده است."
            />


            <UCard class="rounded-3xl" v-if="!contract?.buyer_accepted_contract_at &&
          (normalizeIranianPhoneNumber(userSession?.mobile) == normalizeIranianPhoneNumber(contract?.buyer_mobile))">
              <template #header>
                <h3>تایید مبایعه‌نامه توسط خریدار</h3>
              </template>

              <UAlert
                  class="rounded-2xl"
                  icon="i-heroicons-command-line"
                  color="cyan"
                  variant="soft"
                  title="تایید مبایعه‌نامه"
                  :description="`مبایعه‌نامه با کد رهگیری ${contract?.tracking_code} برای شما ایجاد شده است. جهت تکمیل مبایعه‌نامه نیازمند تایید پیامکی و امضای الکترونیکی شما است.`"
              />

              <div class="flex flex-col">
                <ConfirmContractModal  v-if="contract" :contract="contract" @confirm-contract="fetchContract"/>
              </div>
            </UCard>



          </div>

        </div>



        <!----- not found contract ------>
        <UCard v-else class="mt-8 flex flex-col">
          <p>خطایی در دریافت مبایعه‌نامه رخ داد.</p>
          <UButton @click="fetchContract" label="تلاش مجدد" class="mt-4 py-2 px-6" variant="outline"/>
        </UCard>
      </div>



    </div>

  </div>


</template>

<style scoped></style>
