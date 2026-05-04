<script setup lang="ts">
import {ref, defineEmits, defineProps} from 'vue'
import {inquiriesRepository} from "~/repository/inquiries_repository";
import type {User} from "~/types/user";
import type {Shahkar} from "~/types/shahkar";
const { functions } = useAppwrite()
const inquiriesRepo = inquiriesRepository(functions)
const userSession = useCookie<User|null>("userSession")

const props = defineProps(["form"])
const emit = defineEmits(["completedFetch"])

const loading = ref<boolean>(true)
const content = ref<Shahkar|null>(null)
const fetchData = async () => {
  loading.value = true
  content.value = await inquiriesRepo.userShahkar(props.form)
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
          <p>ستعلام تطبیق موبایل</p>
        </template>
        <div>
          <div class="flex justify-center items-center flex-col">
            <UButton loading disabled variant="ghost" />
            <span>در حال بررسی تطبیق شماره موبایل و کد ملی، لطفا شکیبا باشید.</span>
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
                <p class="mr-4">ستعلام تطبیق موبایل</p>
              </div>
            </template>
            <div>
              <span>شماره موبایل و کد ملی مطابقت دارد و به نام یک شخص است.</span>
            </div>
          </UCard>
        </div>

        <div v-else>
          <UCard class="bg-red-500 text-white">
            <template #header>
              <div class="flex items-center">
                <UIcon name="hugeicons:alert-circle" class="text-2xl text-white"/>
                <p class="mr-4">ستعلام تطبیق موبایل</p>
              </div>
            </template>
            <div>
              <div class="flex justify-center items-center flex-col">
                <span>شماره موبایل و کد ملی مطابقت ندارد . لطفا به مرحله مشخصات رفته و اطلاعات را ویرایش کنید و سپس مجددا تلاش کنید</span>
              </div>

            </div>
          </UCard>
        </div>


      </div>


      <div v-else>
        <UCard>
          <template #header>
            <p>ستعلام تطبیق موبایل</p>
          </template>
          <div class="flex justify-center items-center flex-col">
            <span>مشکلی در تطبیق شماره موبایل و کد ملی رخ داد. لطفا مجددا تلاش کنید.</span>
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