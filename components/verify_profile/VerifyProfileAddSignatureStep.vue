<script lang="ts" setup>

import {defineEmits, defineProps, ref} from "vue";
import type {User} from "~/types/user";
import * as yup from "yup";
import type { FormSubmitEvent } from '#ui/types'
import {userRepository} from "~/repository/user_repository";
import {authRepository} from "~/repository/auth_repository";
import VerifyProfileAddVideoSelfieBox from "~/components/verify_profile/VerifyProfileAddVideoSelfieBox.vue";
import VerifyProfileAddSignatureBox from "~/components/verify_profile/VerifyProfileAddSignatureBox.vue";
const { functions, database, account} = useAppwrite()
const userRepo = userRepository(functions)
const authRepo = authRepository(account, database, functions)
const toast = useToast()
const userSession = useCookie<User|null>("userSession")
const emit = defineEmits(['completed', 'backStep', 'nextStep']);
defineProps(['userCivilForm', 'userShahkarForm']);



const schema = yup.object({
  image_selfie: yup.string().required('عکس سلفی را بارگذاری کنید'),
  video_selfie: yup.string().required('ویديو سلفی را بارگذاری کنید'),
  signature: yup.string().required('امضا خود را رسم کنید'),
  password: yup.string().required('رمز شخصی را وارد کنید').min(6, 'رمز شخصی باید حداقل ۶ کاراکتر باشد'),
  password_confirmation: yup.string().required("تکرار رمز را وارد کنید").oneOf([yup.ref("password")], "تکرار رمز اشتباه است")
})

const loading = ref<boolean>(false)
type Schema = yup.InferType<typeof schema>

const state = reactive({
  image_selfie: undefined,
  video_selfie: undefined,
  signature: undefined,
  password: undefined,
  password_confirmation: undefined,
  user_id: userSession.value?.id
})




const setImageSelfieId = (event:any) => {
  state.image_selfie = event
}

const setVideoSelfieId = (event:any) => {
  state.video_selfie = event
}

const setSignatureId = (event:any) => {
  state.signature = event
}

const  onSubmit = async (event: FormSubmitEvent<Schema>) => {

  loading.value = true
  const res = await userRepo.update(state)
  if(res){
    await authRepo.get();
    emit("nextStep")
  }else{
    toast.add({title: "خطایی در ثبت اطلاعات رخ داد. لطفا مجددا تلاش کنید", color: 'red'})
  }
  loading.value = false

}

</script>

<template>


  <UForm  @submit="onSubmit" class=" flex md:m-0 md:mt-8 m-4" :schema="schema" :state="state">
    <UCard class="w-full rounded-3xl">
      <template #header>
        <h1>ثبت امضا و رمز شخصی</h1>
      </template>


      <UAlert title="برای تکمیل احراز هویت و ثبت امضای الکترونیک (رمز شخصی) باید عکس سلفی، تصویر امضا و ویدئو سلفی خودتان را ارسال کنید."
              color="blue"
              variant="soft" />

      <p class="my-4">در هنگام عکس‌برداری و فیلم‌برداری به این نکات توجه کنید:</p>

      <ul class="text-gray-500 text-sm">
        <li>۱- عکس سلفی بدون عینک و کلاه باشد.</li>
        <li>۲- نور مناسب وجود داشته باشد.</li>
        <li>۳- تنها یک چهره در کادر باشد.</li>
        <li>۴- شئونات اسلامی وپوشش مناسب رعایت شود.</li>
      </ul>




      <div class="grid grid-cols-12 gap-4">


        <div class="md:col-span-6 md:col-start-4 col-span-12 flex flex-col space-y-4 mt-8">

          <UFormGroup label="عکس سلفی" name="image_selfie" class="w-full">
            <VerifyProfileAddImageSelfieBox :file-id="state.image_selfie" @uploaded="setImageSelfieId"/>
          </UFormGroup>

          <UFormGroup label="ویديو سلفی" name="video_selfie" class="w-full">
            <VerifyProfileAddVideoSelfieBox :file-id="state.video_selfie" @uploaded="setVideoSelfieId"/>
          </UFormGroup>

          <UFormGroup label="تصویر امضا" name="signature" class="w-full">
            <VerifyProfileAddSignatureBox :file-id="state.signature" @set-signature-id="setSignatureId"/>
          </UFormGroup>


          <UFormGroup label="رمز شخصی" name="password">
            <UAlert title="رمز شخصی جایگزین امضای شما در تایید مبایعه‌نامه الکترونیکی است و اعتبار امضای شما را دارد. این رمز را در اختیار کسی قرار ندهید."
                    color="blue"
                    variant="soft" class="mb-2"/>
            <UInput v-model="state.password" size="md" placeholder="رمز شخصی"/>
          </UFormGroup>

          <UFormGroup label="تکرار رمز" name="password_confirmation">
            <UInput v-model="state.password_confirmation" size="md" placeholder="تکرار رمز"/>
          </UFormGroup>

        </div>
      </div>

      <template #footer>
        <div class="flex md:justify-end">
          <UButton :disabled="loading" @click="emit('backStep')" label="قبلی" color="white" variant="solid" class="h-10 w-24 flex justify-center"/>
          <UButton :loading="loading" type="submit" size="md" class="h-10 md:grow-0 grow md:w-24 flex justify-center mr-4" label="ادامه" />
        </div>
      </template>
    </UCard>
  </UForm>


</template>

<style scoped></style>
