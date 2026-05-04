<script setup lang="ts">

import {ref} from 'vue'
import {transactionRepository} from "~/repository/transaction_repository";
import type {Transaction} from "~/types/transaction";
import {findTransactionStatusName, timeToAgo} from "~/utils/helper";
import {TransactionStatusEnums} from "~/enums/transaction_status_enums";

const { database } = useAppwrite()
const transactionRepo = transactionRepository(database)


useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - تراکنش‌ها',
})

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})

const offset = ref<number>(0)
const limit = ref<number>(15)
const page = ref<number>(1)
const total = ref<number>(0)
const fetchLoading = ref(false)
const transactions = ref<Transaction[]|null>(null)
const moreRef = ref(null)



onMounted( async () => {

  const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !fetchLoading.value) {
            loadMore()
          }
        })
      },
      { threshold: 1.0 }
  )


  if (moreRef.value) {
    observer.observe(moreRef.value)
  }
})


async function fetchData() {

  if(page.value > 1){
    offset.value = (page.value * limit.value) - limit.value
  }else{
    offset.value = 0
  }

  fetchLoading.value = true
  const res = await transactionRepo.index(offset.value, limit.value)

  console.log(res)
  if(res[0]){
    if(transactions.value){
      transactions.value.push(...res[0])
    }else{
      transactions.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (transactions.value?.length ?? 0)) || page.value == 1 && !transactions.value){

    await  fetchData()
  }


}



</script>

<template>

  <div>


    <AppBar class="md:hidden block" title="تراکنش‌ها"/>


    <div class="md:mt-2 mt-20 md:mx-0 mx-4">
      <div class="md:flex justify-between hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'تراکنش‌ها'}]"
        />
      </div>


      <div class="md:overscroll-x-none overflow-x-auto hide-scroll-bar">


        <div class="md:w-full w-[50rem] px-0.5 mt-4 ">
          <UCard class="">
            <div class="flex items-center">
              <div class="basis-2/12"><span>مبلغ</span></div>
              <div class="basis-3/12"><span>کد تراکنش</span></div>
              <div class="basis-2/12"><span>وضعیت</span></div>
              <div class="basis-2/12"><span>تاریخ ثبت</span></div>
              <div class="basis-3/12"><span>آیدی کاربر</span></div>
            </div>
          </UCard>
        </div>


        <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
          <p>در حال دریافت اطلاعات</p>
        </div>

        <div v-if="transactions && transactions.length > 0" class="md:w-full w-[50rem] px-0.5">


          <UCard v-for="item in transactions" :key="item.id"
                 class="mt-4 hover:bg-gray-50 dark:hover:bg-gray-900">

            <div class="flex items-center">

              <div class="basis-2/12"><span class="text-gray-500 text-xs">{{item.amount?.toLocaleString()}}</span></div>
              <div class="basis-3/12"><span class="text-gray-500 text-xs">{{item.order_id}}</span></div>
              <div class="basis-2/12"><span class="text-gray-500 text-xs"
                                            :class="{'text-green-500' : item.status_name == TransactionStatusEnums.success,
                                             'text-red-500' : item.status_name == TransactionStatusEnums.fail ||
                                             item.status_name == TransactionStatusEnums.cancel}">
                {{findTransactionStatusName(item.status_name)}}</span></div>
              <div class="basis-2/12"><span class="text-gray-500 text-xs">{{timeToAgo(item.created_at)}}</span></div>
              <div class="basis-3/12"><span class="text-gray-500 text-xs">{{item.user_id}}</span></div>
            </div>

          </UCard>
        </div>

        <div v-if="(!transactions || transactions.length <= 0) && !fetchLoading" class="h-64 flex items-center justify-center flex-col">
          <p>تراکنشی یافت نشد</p>
        </div>
      </div>




      <div ref="moreRef" class="col-span-12 flex justify-center items-center">
        <UButton v-if="fetchLoading" loading disabled variant="ghost" />
      </div>



    </div>
  </div>

</template>

<style scoped>

</style>