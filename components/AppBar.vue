<script lang="ts" setup>
import {ref, defineProps} from 'vue'
import {generateProfileImageIdLink} from "~/utils/generateAppwriteFileLink";
const props = defineProps(['title'])
const isOpenLogoutModal = ref(false)
const router = useRouter()
import {useUserStore} from "~/stores/userStore";
const userStore = useUserStore()
async function logout() {
  isOpenLogoutModal.value = false;
  await userStore.logout();
  await router.push({path: '/auth/login'})
}


const items = [
  [{
    label: 'پروفایل',
    avatar: {
      src: generateProfileImageIdLink(userStore.user?.image_id)
    }
  }],[{
    label: 'خروج',
    icon: 'mynaui:logout',
    click: () => {
      isOpenLogoutModal.value = true
    }
  }]
]


</script>

<template>

  <div>
    <nav class="fixed top-0 z-10 w-full bg-white dark:bg-zinc-900 md:py-4 py-2 md:px-8 px-4 drop-shadow
    flex items-center justify-between">

      <!----- center------>
      <div class="flex basis-5/6 md:basis-3/6 justify-start md:justify-start items-center">

        <MobileSideBar class="md:hidden block"/>

        <NuxtLink to="/" class="flex items-center justify-start">
          <img class="h-[16px] md:block hidden" src="/assets/images/brand-logo.svg" alt="پنل مدیریت ابرخودرو"/>
          <h1 class="font-extrabold font-lg mr-4 text-primary-900">{{title ?? 'پنل مدیریت ابرخودرو'}}</h1>
        </NuxtLink>

      </div>
      <div class="md:block hidden  basis-3/6">
        <div class="flex justify-start items-center">
          <div class="items-start justify-start hidden w-full md:flex  md:order-1">

          </div>
        </div>
      </div>

      <div class="basis-3/6 flex justify-end items-center">
        <ThemeSwitch/>


        <UDropdown :items="items" :popper="{ placement: 'bottom-start' }">
          <div class="w-10 h-10 mr-4">
            <UserAvatar class="w-full h-full" />
          </div>

        </UDropdown>



      </div>

    </nav>


    <UModal v-model="isOpenLogoutModal" dir="rtl">
      <div class="p-4" >
        <h3>آیا از خروج خود مطمعن هستید؟</h3>
        <div class="flex justify-between mt-8">
          <UButton @click="logout" color="gray" variant="solid" class="py-3 px-12">بله</UButton>
          <UButton @click="isOpenLogoutModal = false" color="primary" variant="solid" class="py-3 px-12">خیر</UButton>
        </div>
      </div>
    </UModal>


  </div>

</template>

<style scoped></style>
