<script setup lang="ts">
import {ref, onMounted} from "vue"
import moment from "moment/moment";
import {Query} from "appwrite";

const { database } = useAppwrite()

const loading = ref<boolean>(true)
const limit = ref<number>(50);
const offset = ref<number>(0);
const totalAmount = ref<number>(0);
const totalCount = ref<number>(0);
const hasMore = ref<boolean>(true)


onMounted(async () => {
  await fetchData()
})




const changeSelected = async () => {
  await fetchData()
}




const fetchData = async () => {
  loading.value = true;
  hasMore.value = true; // Ensure it's initially true

  try {
    while (hasMore.value) {
      console.log('Fetching with offset:', offset.value);
      const response = await database.listDocuments("main", "payments", [
        Query.limit(limit.value),
        Query.offset(offset.value),
        Query.isNotNull('amount'),
        Query.notEqual('merchant', 'zibal'),
        Query.equal('status_name', 'success'),
      ]);

      console.log('Documents fetched:', response.documents.length);
      totalAmount.value += response.documents.reduce((sum, doc) => sum + doc.amount, 0);
      totalCount.value += response.documents.length

      if (response.documents.length < limit.value || response.documents.length === 0) {
        console.log('No more documents to fetch');
        hasMore.value = false;
      } else {
        offset.value += limit.value;
      }
    }
  } catch (e) {
    console.log('Error:', e);
    hasMore.value = false;
    totalAmount.value = 0;
  }

  loading.value = false;
}





</script>

<template>

  <UCard>
    <div v-if="!loading">
      <div class="flex justify-between items-center">
        <p class="text-sm text-gray-500">مجموع تراکنش‌ها (ریال)</p>
        <p class="text-sm text-gray-500">{{totalCount}}</p>
      </div>

      <div class="flex justify-start items-center mt-4">
        <div class="h-10 w-10 bg-primary-500 rounded-lg flex justify-center items-center">
          <UIcon name="hugeicons:user-multiple-02" class="text-white w-6 h-6"/>
        </div>
        <h5 class="mr-4 font-bold text-xl">{{totalAmount.toLocaleString()}}</h5>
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