<script setup lang="ts">
import {ref, onMounted} from "vue"
import {Query} from "appwrite";

const { database } = useAppwrite()

const total = ref<number>(0)
const loading = ref<boolean>(true)



onMounted(async () => {
  await fetchData()
})


const fetchData = async () => {
  loading.value = true

  try{
    const res = await database.listDocuments(
        "main",
        "users",
        [
            Query.equal("change_password_request_status", "pending"),
          Query.limit(1),
        ]
    )

    total.value = res.total;

  }catch (e) {
    total.value = 0;
  }

  loading.value = false
}





</script>

<template>

  <UCard>
    <div v-if="!loading">
      <div class="flex justify-between items-center">
        <p class="text-sm text-gray-500">تعداد تغییر رمز در انتظار بررسی</p>
      </div>

      <div class="flex justify-start items-center mt-4">
        <div class="h-10 w-10 bg-primary-500 rounded-lg flex justify-center items-center">
          <UIcon name="hugeicons:square-lock-minus-02" class="text-white w-6 h-6"/>
        </div>
        <h5 class="mr-4 font-bold text-xl">{{total}}</h5>
      </div>
    </div>

    <div v-else>
      <div class="flex justify-between items-center">
        <USkeleton class="h-4 w-[100px]" />
        <USkeleton class="h-4 w-[50px]" />
      </div>

      <div class="flex justify-start items-center mt-4">
        <USkeleton class="h-10 w-10" />
        <USkeleton class="h-4 w-[100px] mr-4" />
      </div>
    </div>
  </UCard>

</template>

<style scoped>

</style>