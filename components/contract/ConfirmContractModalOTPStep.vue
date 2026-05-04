<script setup lang="ts">
import {ref} from 'vue'
import {contractRepository} from "~/repository/contract_repository";
import { normalizeIranianPhoneNumber } from '~/utils/phoneNormalizer';
import type {User} from "~/types/user";

const { functions } = useAppwrite()
const userSession = useCookie<User|null>("userSession")
const contractRepo = contractRepository(functions)
const toast = useToast()

const props = defineProps(["contract", "confirmContractForm"])
const emit = defineEmits(["submitConfirmContract"])
const requestSendOTPLoading = ref(false)
const confirmContractLoading = ref(false)
const sendedOTP = ref(false)
const counterTimer = ref(120);

onMounted(async () => {
  await requestSendOTP()
})

async function requestSendOTP() {

  if(!sendedOTP.value){
    requestSendOTPLoading.value = true
    const formData = {
      user_id: userSession.value?.id,
      contract_id: props.contract?.id
    }
    const sendRequestOTP = await contractRepo.sendConfirmMessages(formData)

    if(sendRequestOTP){
      sendedOTP.value = true
      startTimer()
    }else{
      toast.add({ title: 'خطایی در ارسال کد تایید رخ داده است. لطفا مجددا تلاش کنید.' , color: 'red'})
    }

    requestSendOTPLoading.value = false
  }


}





function startTimer() {
  counterTimer.value = 120;
  let intervalId = setInterval(() => {
    counterTimer.value = counterTimer.value - 1;
    if(counterTimer.value == 0){
      sendedOTP.value = false
    }
    if(counterTimer.value === 0) clearInterval(intervalId)
  }, 1000)
}



function formatCountDownTimer(seconds: number): string {
  const minutes: number = Math.floor(seconds / 60);
  const remainingSeconds: number = seconds % 60;

  const minutesStr: string = minutes < 10 ? `0${minutes}` : `${minutes}`;
  const secondsStr: string = remainingSeconds < 10 ? `0${remainingSeconds}` : `${remainingSeconds}`;

  return `${minutesStr}:${secondsStr}`;
}





async function confirmContract() {
  if(props.confirmContractForm.otp && props.confirmContractForm.otp.length == 4){
    confirmContractLoading.value = true
    props.confirmContractForm.contract_id = props.contract?.id
    props.confirmContractForm.person = normalizeIranianPhoneNumber(props.contract?.seller_mobile)
        === normalizeIranianPhoneNumber(userSession.value?.mobile) ? "seller": "buyer"
    const confirm = await contractRepo.confirmContract(props.confirmContractForm)

    confirmContractLoading.value = false

    if(confirm){
      toast.add({ title: 'مبایعه‌نامه توسط شما تایید شد' , color: 'green'})
      emit("submitConfirmContract")
    }else{
      toast.add({ title: 'خطایی در تایید رخ داده است. لطفا مجددا تلاش کنید.' , color: 'red'})
    }


  }
}



</script>

<template >
  <div>
    <p>
      لطفا کد تایید مبایعه‌نامه که به شماره ۰۹۱۱۴۴۸۴۷۰۸ ارسال شده است را وارد کنید.
    </p>

    <UAlert
        class="mt-4"
        color="blue"
        variant="soft"
        title="توجه"
        description="امضای الکترونیکی شما به همراه کد تایید از نظر قانونی برابر با امضای رسمی شماست و به معنای پذیرش این مبایعه‌نامه است."
    />

    <div class="flex justify-center mt-2 mb-6">
      <div style="display: flex; flex-direction: row">

        <OtpInput v-model="confirmContractForm.otp" :fields="4" @completed="confirmContractForm.otp = $event"></OtpInput>
      </div>
    </div>


    <UButton @click="confirmContract"
             :loading="confirmContractLoading"
             type="submit"
             class="button-elevation w-full h-12 text-center flex justify-center mt-3"
             label="ثبت کد تایید و پذیرش مبایعه‌نامه"
    />


    <UButton
        class="mt-4"
        variant="outline"
        :color="!sendedOTP ? 'blue' : 'gray'"
        :disabled="sendedOTP"
        @click="requestSendOTP"
        :loading="requestSendOTPLoading"
    >
      <span>درخواست مجدد کد</span>
      <span v-if="sendedOTP">{{formatCountDownTimer(counterTimer)}}</span>
    </UButton>


  </div>

</template>



<style scoped>

</style>