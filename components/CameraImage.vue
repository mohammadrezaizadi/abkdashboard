

<script setup>
import { ref, onMounted, defineEmits } from 'vue'

const emit = defineEmits(['capture']);


const errorAccessCamera = ref(null)
const video = ref(null)
const canvas = ref(null)
const photo = ref(null)

onMounted(() => {
  init()
})


const init = () => {
  photo.value = null
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          video.value.srcObject = stream
          video.value.play()
          errorAccessCamera.value = null
        })
        .catch(err => {
          errorAccessCamera.value = "لطفا دسترسی دوربین مرورگر را برا سایت پنل مدیریت ابرخودرو فعال کنید."
          console.error("Error accessing the camera: ", err)
        })
  }
}


const capture = () => {
  const context = canvas.value.getContext('2d')
  context.drawImage(video.value, 0, 0, 320, 240)
  photo.value = canvas.value.toDataURL('image/png')
}


const save = () => {
  emit('capture', photo.value)
}


</script>


<template>
  <div v-if="!errorAccessCamera">

    <div v-if="photo" >
      <div class="flex justify-center">
        <img :src="photo" alt="user selfie" class="rounded-xl border-2 border-primary-500" style="height: 240px; width: 320px">
      </div>
      <p class="mt-4">در صورتی که عکس مورد تایید شماست آن را ثبت کنید. در غیر این صورت مجددا عکس بگیرید.</p>
    </div>
    <div v-else class="relative flex justify-center items-center">
      <img src="/images/user-frame.png" alt="user frame"
           class="absolute object-contain" style="height: 230px; width: 310px"/>
      <video ref="video" width="320" height="240" autoplay class="rounded-xl border-2 border-primary-500"></video>
      <canvas ref="canvas" width="320" height="240" style="display:none;"></canvas>
    </div>

    <p v-if="!photo" class="mt-4">به نکات زیر توجه کنید:</p>
    <ul v-if="!photo" class="mt-1 text-gray-500 text-sm mb-8">
      <li>۱- سعی کنید در کادر مشخص شده قرار بگیرید.</li>
      <li>- فقط یک چهره در کادر باشد</li>
    </ul>
    <UButton v-if="!photo" @click="capture" label="گرفتن عکس" class="h-10 w-full flex justify-center"/>


    <div v-if="photo" class="flex justify-between mt-4">
      <UButton @click="save" label="ثبت عکس" class="h-10 grow flex justify-center ml-4"/>
      <UButton color="gray" variant="outline"
               @click="init" label="ثبت مجدد عکس" class="h-10 grow flex justify-center"/>
    </div>

  </div>

  <div v-else>
    <p>دسترسی دوربین برای سایت پنل مدیریت ابرخودرو غیرفعال است. لطفا دسترسی دوربین مرورگر را برای پنل مدیریت ابرخودرو فعال کنید.</p>
  </div>
</template>


<style scoped>

</style>
