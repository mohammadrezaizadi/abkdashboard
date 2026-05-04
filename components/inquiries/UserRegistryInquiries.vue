<script setup lang="ts">
import {ref, defineEmits, defineProps} from 'vue'
import {inquiriesRepository} from "~/repository/inquiries_repository";
import type {CivilRegistry} from "~/types/civil_registry";
import type {User} from "~/types/user";
const { functions } = useAppwrite()
const inquiriesRepo = inquiriesRepository(functions)
const userSession = useCookie<User|null>("userSession")

const props = defineProps(["form"])
const emit = defineEmits(["completedFetch"])

const loading = ref<boolean>(true)
const content = ref<CivilRegistry|null>(null)
const fetchData = async () => {
  loading.value = true
  content.value = await inquiriesRepo.userCivilRegistry(props.form)
  loading.value = false
  emit("completedFetch", content)
}



onMounted(() => fetchData())



</script>

<template>
  <div>
    <div v-if="loading">
      <UCard>
        <template #header>
          <p>استعلام هویت</p>
        </template>
        <div>
          <div class="flex justify-center items-center flex-col">
            <UButton loading disabled variant="ghost" />
            <span>در حال دریافت اطلاعات از بانک اطلاعاتی. لطفا شکیبا باشید</span>
          </div>

        </div>
      </UCard>
    </div>

    <div v-else>

      <div v-if="content">

        <div v-if="content.matched == true">
          <UCard class="border border-green-500">
            <template #header>
              <div class="flex items-center">
                <UIcon name="hugeicons:checkmark-circle-02" class="text-2xl text-green-500"/>
                <p class="mr-4">استعلام هویت</p>
              </div>
            </template>
            <div>

              <div class="flex md:justify-start justify-between">
                <div>نام: </div>
                <div class="md:mr-4 text-gray-500">{{content.first_name}}</div>
              </div>

              <div class="flex md:justify-start justify-between mt-2">
                <div>نام خانوادگی: </div>
                <div class="md:mr-4 text-gray-500">{{content.last_name}}</div>
              </div>

              <div class="flex md:justify-start justify-between mt-2">
                <div>نام پدر: </div>
                <div class="md:mr-4 text-gray-500">{{content.father_name}}</div>
              </div>

              <div class="flex md:justify-start justify-between mt-2">
                <div>کد ملی: </div>
                <div class="md:mr-4 text-gray-500">{{content.national_code}}</div>
              </div>

              <div class="flex md:justify-start justify-between mt-2">
                <div>تاریخ تولد: </div>
                <div class="md:mr-4 text-gray-500">{{content.birth_date}}</div>
              </div>

              <div class="flex md:justify-start justify-between mt-2">
                <div>وضعیت زنده بودن: </div>
                <div class="md:mr-4 text-gray-500">{{content.alive ? 'در قید حیات است': 'فوت شده است.'}}</div>
              </div>

              <div class="flex md:justify-start justify-between mt-2">
                <div>موبایل: </div>
                <div class="md:mr-4 text-gray-500" dir="ltr">{{userSession?.mobile}}</div>
              </div>

            </div>
          </UCard>
        </div>

        <div v-else>
          <UCard class="bg-red-500 text-white">
            <template #header>
              <div class="flex items-center">
                <UIcon name="hugeicons:alert-circle" class="text-2xl text-white"/>
                <p class="mr-4">استعلام هویت</p>
              </div>
            </template>
            <div>
              <div class="flex justify-center items-center flex-col">
                <span>اطلاعات مطابقت ندارد. لطفا به مرحله مشخصات رفته و اطلاعات را ویرایش کنید و سپس مجددا تلاش کنید.</span>
              </div>

            </div>
          </UCard>
        </div>


      </div>


      <div v-else>
        <UCard>
          <template #header>
            <p>استعلام هویت</p>
          </template>
          <div class="flex justify-center items-center flex-col">
            <span>خطایی در دریافت اطلاعات هویتی رخ داد. لطفا مجدد تلاش کنید.</span>
            <div class="flex justify-center mt-4">
              <UButton @click="fetchData" label="تلاش مجدد"/>
            </div>
          </div>
        </UCard>
      </div>

    </div>
  </div>
</template>

<style scoped>

</style>