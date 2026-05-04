<script setup lang="ts">

import {ref} from 'vue'

const props = defineProps(['contract'])

const text = ref<string>("پیش‌نویس")
const borderColor = ref<string>("border-gray-500")
const textColor = ref<string>("text-gray-500")

function convert() {

  if(props.contract){


    if(props.contract.seller_canceled_contract_at === null && props.contract.buyer_canceled_contract_at === null){
      if(props.contract.payment_status == "success"){
        textColor.value = "text-blue-500";
        borderColor.value = "border-blue-500";
        text.value = "در انتطار استعلام";

        if(props.contract.seller_sent_accept_sms_at != null || props.contract.buyer_sent_accept_sms_at != null){
          textColor.value = "text-cyan-500";
          borderColor.value = "border-cyan-500";
          text.value = "در انتطار تایید طرفین";

          if(props.contract.seller_accepted_contract_at != null && props.contract.buyer_accepted_contract_at == null){
            textColor.value = "text-teal-500";
            borderColor.value = "border-teal-500";
            text.value = "در انتطار تایید خریدار";
          }

          if(props.contract.seller_accepted_contract_at == null && props.contract.buyer_accepted_contract_at != null){
            textColor.value = "text-teal-500";
            borderColor.value = "border-teal-500";
            text.value = "در انتطار تایید فروشنده";
          }


          if(props.contract.seller_accepted_contract_at != null && props.contract.buyer_accepted_contract_at != null){
            textColor.value = "text-green-500";
            borderColor.value = "border-green-500";
            text.value = "تایید شده توسط طرفین";
          }


        }


      }
    }else{
      textColor.value = "text-orange-500";
      borderColor.value = "border-orange-500";
      text.value = "فسخ شده";
    }


  }



}

onMounted(() => {
  convert()
})



</script>

<template>
  <div class="flex flex-row justify-center items-center border-[2px] rounded-3xl px-2 py-1" :class="borderColor">
    <div class="w-4 h-4 border-4 rounded-3xl ml-1" :class="borderColor"></div>
    <span class="text-xs" :class="textColor">{{text}}</span>
  </div>
</template>

<style scoped>

</style>