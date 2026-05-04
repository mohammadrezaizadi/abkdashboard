<script lang="ts" setup>
import {ref, onMounted} from 'vue'
import { authRepository } from "~/repository/auth_repository";
import {object, string} from "yup";
import type {FormErrorEvent, FormSubmitEvent} from "#ui/types";
import {useUserStore} from "~/stores/userStore";


const { account, database, functions } = useAppwrite()
const authRepo = authRepository(account, database, functions)
const route = useRoute()

const userStore = useUserStore()
const router = useRouter()
const toast = useToast()
const isLoading = ref<boolean>(false);


const state = reactive({
  email: undefined,
  password: undefined
})


const schema = object({
  email: string().email("ایمیل استاندارد نیست").required("ایمیل را وارد کنید"),
  password: string().required("رمز عبور را وارد کنید")
})


const onSubmit = async (event: FormSubmitEvent<any>) => {

  if(isLoading.value) return;

  try {
    isLoading.value = true;

    const res = await authRepo.login(state)
    if(res){
      await userStore.fetchData()
    }
    isLoading.value = false;

    if(res){

      await router.push({path: "/"})

    }else{
      toast.add({ title: 'خطا در ورود' , color: 'red'})
    }

  } catch (err) {
    toast.add({ title: 'خطا در ورود', color: 'red'})
    isLoading.value = false;
  }

}


async function onError (event: FormErrorEvent) {
  const element = document.getElementById(event.errors[0].id)
  element?.focus()
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}


async function checkIsLogin() {
  await userStore.fetchData()
  if(userStore.user){
    toast.add({ title: 'قبلا وارد شده‌اید', color: 'blue' })
    await router.push({path: "/"})
  }

}


onMounted(async () => {
  await checkIsLogin()
})


useSeoMeta({
  title: 'پنل مدیریت ابرخودرو - ورود',
})


</script>

<template>
  <div class="grid grid-cols-12 md:mx-0 mx-4 md:my-12 my-8">

    <div class="md:col-span-4 md:col-start-5 col-span-12">
      <UForm :state="state" @submit="onSubmit" @error="onError"
             :schema="schema" class="">

        <UCard class="rounded-3xl w-full">
          <template #header>
            <div class="text-center">
              <h1 class="text-xl">ورود به پنل</h1>
            </div>
          </template>

          <div class="flex items-center justify-center">
            <img src="/images/abk-login-logo.svg"  class="w-36 h-36" alt="لوگو پنل مدیریت ابرخودرو"/>
          </div>

          <div class="flex flex-col space-y-4">


            <UFormGroup label="ایمیل" name="email">
              <UInput v-model="state.email" size="xl" placeholder="ایمیل" type="mail"/>
            </UFormGroup>

            <UFormGroup label="رمز عبور" name="password">
              <UInput v-model="state.password" size="xl" placeholder="رمز عبور" type="password"/>
            </UFormGroup>


          </div>

          <template #footer>
            <div class="flex justify-end">
              <UButton :loading="isLoading" type="submit" size="xl" class="md:w-auto  md:grow-0 grow flex justify-center"
                       label="ورود" trailing-icon="mynaui:chevron-left"/>
            </div>
          </template>

        </UCard>

      </UForm>
    </div>

  </div>
</template>

<style scoped></style>
