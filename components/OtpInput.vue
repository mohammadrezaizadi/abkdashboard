<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue';
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{ fields: number }>();

const otpCode = ref('');
const otpInput = ref(null);

const data = ref<string[]>(Array(props.fields).fill(''));
const firstInputEl = ref<HTMLElement[]>([]);
const emit = defineEmits(['update:modelValue', 'completed']);

watch(
    data,
    (newVal) => {
      if (
          newVal.every(value => value !== '') &&
          newVal.length === props.fields &&
          !newVal.includes('')
      ) {
        emit('update:modelValue', Number(newVal.join('')));
        onCompleted();
      } else {
        emit('update:modelValue', null);
      }
    },
    { deep: true }
);

const handleOtpInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const value = target.value;

  if (value && target.nextElementSibling) {
    (target.nextElementSibling as HTMLInputElement).focus();
  } else if (value === '' && target.previousElementSibling) {
    (target.previousElementSibling as HTMLInputElement).focus();
  }
};

const handlePaste = (e: ClipboardEvent) => {
  const pasteData = e.clipboardData?.getData('text') || '';
  const values = pasteData.split('').slice(0, props.fields);
  data.value = values.concat(Array(props.fields - values.length).fill(''));

  // Move focus to the last filled input
  if (firstInputEl.value[values.length - 1]) {
    firstInputEl.value[values.length - 1].focus();
  }
};

const onCompleted = () => {
  emit('completed', Number(data.value.join('')));
};

const autoFillOtp = (otp: string) => {
  const values = otp.split('').slice(0, props.fields);
  data.value = values.concat(Array(props.fields - values.length).fill(''));
};

onMounted(() => {
  // Initialize the first input ref array with the correct length
  firstInputEl.value = Array(props.fields).fill(null)

  if ('OTPCredential' in window) {
    navigator.credentials.get({
      otp: { transport: ['sms'] }
    }).then(otp => {
      otpCode.value = otp.code;
      autoFillOtp(otpCode.value);
    }).catch(err => {
      console.error('Error fetching OTP:', err);
    });
  }
});
</script>

<template>
  <div class="otp w-full flex justify-around gap-1" dir="ltr" @input="handleOtpInput">
    <template v-for="(field, index) in fields" :key="index">
      <input
          v-model="data[index]"
          ref="el => firstInputEl[index] = el"
          type="text"
          maxlength="1"
          class="border rounded w-10 h-10 text-center"
          @paste="index === 0 && handlePaste"
      />
    </template>
  </div>
</template>

<style scoped>
input {
  padding: 10px;
  font-size: 1.2em;
}
</style>
