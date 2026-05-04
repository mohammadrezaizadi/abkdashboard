<script setup>
import { ref, onMounted, onUnmounted, nextTick, defineEmits } from 'vue'

const emit = defineEmits(['record'])

const errorAccessCamera = ref(null)
const recording = ref(false)
const timer = ref(0)
const video = ref(null)
const recordedVideo = ref(null)
const recordedBlob = ref(null)
let mediaRecorder = null
let chunks = []
let countdownInterval = null

onMounted(() => {
  init()
})

const init = () => {
  recordedBlob.value = null
  timer.value = 0
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          video.value.srcObject = stream
          video.value.play()
          errorAccessCamera.value = null

          mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'video/webm',
          })
          mediaRecorder.ondataavailable = handleDataAvailable
          mediaRecorder.onstop = handleStop
        })
        .catch(err => {
          errorAccessCamera.value = "لطفا دسترسی دوربین مرورگر را برای سایت پنل مدیریت ابرخودرو فعال کنید."
          console.error("Error accessing the camera: ", err)
        })
  }
}

const handleDataAvailable = (event) => {
  if (event.data.size > 0) {
    chunks.push(event.data)
  }
}

const handleStop = async () => {
  recordedBlob.value = new Blob(chunks, { type: 'video/webm;' })
  await nextTick() // Ensure DOM update
  recordedVideo.value.src = URL.createObjectURL(recordedBlob.value)
  chunks = []
}

const startRecording = () => {
  if (mediaRecorder && mediaRecorder.state === 'inactive') {
    mediaRecorder.start()
    recording.value = true
    console.log('Recording started')
    startCountdown()
  }
}


const startCountdown = () => {
  timer.value = 0
  countdownInterval = setInterval(() => {
    timer.value++
    if (timer.value >= 5) {
      clearInterval(countdownInterval)
      mediaRecorder.stop()
      recording.value = false
      console.log('Recording stopped')
    }
  }, 1000)
}

const saveRecording = () => {
  emit('record', recordedBlob.value)
}

onUnmounted(() => {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop()
  }
  if (video.value && video.value.srcObject) {
    video.value.srcObject.getTracks().forEach(track => track.stop())
  }

  if (countdownInterval) {
    clearInterval(countdownInterval)
  }

})
</script>

<template>
  <div v-if="!errorAccessCamera">
    <div v-if="recordedBlob">
      <div class="flex justify-center">
        <video ref="recordedVideo" controls class="rounded-xl border-2 border-primary-500" style="height: 240px; width: 320px"></video>
      </div>
      <p class="mt-4">در صورتی که ویدیو مورد تایید شماست آن را ثبت کنید. در غیر این صورت مجددا ویدیو بگیرید.</p>
    </div>
    <div v-else class="relative flex justify-center items-center">
      <img src="/images/user-frame.png" alt="user frame"
           class="absolute object-contain" style="height: 230px; width: 310px"/>
      <video ref="video" width="320" height="240" autoplay class="rounded-xl border-2 border-primary-500"></video>
    </div>

    <p v-if="!recordedBlob" class="mt-4">زمان ویديو ۵ ثانیه است.</p>
    <p v-if="!recordedBlob" class="mt-4">در زمان ثبت ویديو یک بار به سمت راست نگاه کنید سپس به سمت چپ نگاه کنید</p>
    <p v-if="!recordedBlob" class="mt-4">به نکات زیر توجه کنید:</p>
    <ul v-if="!recordedBlob" class="mt-1 text-gray-500 text-sm mb-8">
      <li>۱- سعی کنید در کادر مشخص شده قرار بگیرید.</li>
      <li>۲- فقط یک چهره در کادر باشد</li>
    </ul>
    <UButton v-if="!recordedBlob && !recording" @click="startRecording" label="شروع ضبط" class="h-10 w-full flex justify-center"/>
    <div v-if="recording" class="h-10 w-full flex justify-center items-center border border-gray-500 rounded-xl text-gray-500">
      <div class="h-4 w-4 rounded-full bg-red-500"></div>
      <span class="mx-2">در حال ضبط</span>
      <span>00:0{{timer}}</span>
    </div>

    <div v-if="recordedBlob" class="flex justify-between mt-4">
      <UButton @click="saveRecording" label="ثبت ویدیو" class="h-10 grow flex justify-center ml-4"/>
      <UButton color="gray" variant="outline"
               @click="init" label="ثبت مجدد ویدیو" class="h-10 grow flex justify-center"/>
    </div>
  </div>

  <div v-else>
    <p>دسترسی دوربین برای سایت پنل مدیریت ابرخودرو غیرفعال است. لطفا دسترسی دوربین مرورگر را برای پنل مدیریت ابرخودرو فعال کنید.</p>
  </div>
</template>

<style scoped>

</style>
