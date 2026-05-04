<script lang="ts" setup>

import {ref} from 'vue'
import {userRepository} from "~/repository/user_repository";
import type {User} from "~/types/user";
import UserStatusBadge from "~/components/user/UserStatusBadge.vue";
import {UserVerificationStatusEnums} from "~/enums/user_verification_status_enums";
import { generateProfileImageIdLink } from "~/utils/generateAppwriteFileLink";
import {timeToAgo} from "~/utils/helper";

const route = useRoute()
const { functions, database } = useAppwrite()
const userRepo = userRepository(functions, database)

definePageMeta({
  layout: 'panel',
  middleware: ['auth'],
})

useSeoMeta({
  titleTemplate: 'پنل مدیریت ابرخودرو - کاربر‌ها',
})

const filterSelectItems = [
  {
    label: "همه",
    slot: "all"
  },
  {
    label: "در انتظار بررسی‌ها",
    slot: UserVerificationStatusEnums.pending
  },
  {
    label: "تایید شده‌ها",
    slot: UserVerificationStatusEnums.accept
  },
  {
    label: "رد شده‌ها",
    slot: UserVerificationStatusEnums.reject
  },
]


const offset = ref<number>(0)
const limit = ref<number>(25)
const page = ref<number>(1)
const total = ref<number>(0)
const querySearchText = ref<string>('')
const querySearchCategory = ref<string>(filterSelectItems[0].slot)
const fetchLoading = ref(true)
const users = ref<User[]|null>(null)
const moreRef = ref(null)



function setSearchQueryParams() {
  if (route.query.search){
    querySearchText.value = route.query.search.toString()
  }

  if (route.query.category){
    querySearchCategory.value = route.query.category.toString()
  }
}




onMounted(() => {
  setSearchQueryParams()


  loadMore()
  const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (fetchLoading.value === false || fetchLoading.value === null)) {
            loadMore()
          }
        })
      },
      { threshold: 1.0 }
  )


  setInterval(() => {
    if (moreRef.value) {
      observer.observe(moreRef.value)
    }
  }, 10)

})

async function fetchData() {

  if(page.value > 1){
    offset.value = (page.value * limit.value) - limit.value
  }else{
    offset.value = 0
  }

  fetchLoading.value = true

  const res = await userRepo.index(offset.value, limit.value, querySearchText.value, querySearchCategory.value)

  console.log(res)
  if(res[0]){
    if(users.value){
      users.value.push(...res[0])
    }else{
      users.value = res[0]
    }
    total.value = res[1]
    page.value = page.value+1
    offset.value = offset.value + limit.value
  }

  fetchLoading.value = false

}


const loadMore = async () => {

  if((total.value > (users.value?.length ?? 0)) || page.value == 1 && !users.value){

    await  fetchData()
  }

}



</script>

<template>
  <div class="">

    <AppBar class="md:hidden block" title="کاربران"/>


    <div class="md:pt-0 py-16 px-4">


      <div class="md:block hidden">
        <UBreadcrumb
            divider="/"
            :links="[{ label: 'کاربران'}]"
        />
      </div>




      <form class="grid grid-cols-12 gap-4 mt-4">

        <UInput
            v-model="querySearchText"
            name="search"
            id="search"
            class="md:col-span-2 col-span-12"
            icon="i-heroicons-magnifying-glass-20-solid"
            size="md"
            color="gray"
            :trailing="false"
            placeholder="جستجو..."
        />


        <USelectMenu
            v-model="querySearchCategory"
            name="category"
            id="category"
            class="md:col-span-2 col-span-12"
            :options="filterSelectItems"
            placeholder="نوع فیلتر"
            value-attribute="slot"
            option-attribute="label"
            size="md"
            color="gray"
        />



        <UButton
            type="submit"
            class="md:col-span-2 col-span-12 flex justify-center h-9"
            color="blue"
            variant="outline"
            :loading="fetchLoading"
            label="جستجو" />


      </form>



      <div class="md:overscroll-x-none overflow-x-auto hide-scroll-bar md:p-0 p-4">
        <div class="md:w-full w-[60rem] px-0.5 mt-4 ">
          <UCard class="">
            <div class="flex items-center">
              <div class="basis-1/12"><span>تصویر</span></div>
              <div class="basis-2/12"><span>نام</span></div>
              <div class="basis-2/12"><span>نام خانوادگی</span></div>
              <div class="basis-1/12"><span>موبایل</span></div>
              <div class="basis-2/12 flex justify-center"><span>وضعیت</span></div>
              <div class="basis-2/12"><span>وضعیت تغییر رمز</span></div>
              <div class="basis-1/12"><span>تاریخ ثبت نام</span></div>
              <div class="basis-1/12"><span></span></div>
            </div>
          </UCard>



          <div v-if="fetchLoading && page == 1" class="h-64 flex items-center justify-center flex-col">
            <p>در حال دریافت اطلاعات</p>
          </div>

          <div v-if="users && users.length > 0" class="md:w-full w-[60rem] px-0.5">

            <UCard  v-for="item in users" :key="item.id" class="hover:bg-gray-50 dark:hover:bg-gray-900 mt-4">

              <div class="flex items-center">
                <div class="basis-1/12">

                  <NuxtLink :to="`/users/${item.id}`" class="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded">
                    <div class="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded">
                      <img v-if="item.image_id"
                           class="aspect-square object-contain cursor-pointer rounded"
                           :src="generateProfileImageIdLink(item.image_id)"
                           :alt="item.first_name">
                    </div>
                  </NuxtLink>

                </div>
                <NuxtLink :to="`/users/${item.id}`" class="basis-2/12">
                  <span class="text-sm">{{item.first_name ?? ''}}</span>
                </NuxtLink>
                <NuxtLink :to="`/users/${item.id}`" class="basis-2/12">
                  <span class="text-sm">{{item.last_name ?? ''}}</span>
                </NuxtLink>
                <div class="basis-1/12"><span class="text-gray-500 text-xs" dir="ltr">{{item.mobile}}</span></div>
                <div class="basis-2/12">
                  <div class="flex justify-center">
                    <UserStatusBadge :status="item.admin_verification"/>
                  </div>
                </div>
                <div class="basis-2/12">
                  <UserPasswordStatusBadge :status="item.change_password_request_status"/>
                </div>
                <div class="basis-1/12">
                  <span class="text-gray-500 text-xs" dir="ltr">{{timeToAgo(item.created_at)}}</span>
                </div>
                <div class="basis-1/12">
                  <SendNotificationForSingleUser
                      :token="item.fcm_token"
                      :metadata="{callback_url: `/circulars/6716085f001001dd3979`}"
                      class="mr-2"
                  />
                </div>
              </div>

            </UCard>
          </div>

          <div v-if="(!users || users.length <= 0) && !fetchLoading" class="h-64 flex items-center justify-center flex-col">
            <p>کاربری یافت نشد</p>
          </div>


          <div ref="moreRef" class="col-span-12 flex justify-center items-center">
            <UButton v-if="fetchLoading" loading disabled variant="ghost" />
          </div>
        </div>


      </div>

    </div>



  </div>
</template>

<style scoped></style>
