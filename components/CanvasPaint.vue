<template>
  <div>
    <div class="bg-gray-50 dark:bg-gry-500 border-2 border-dashed rounded-md dark:border-gray-500">
      <canvas  ref="canvas" :width="width" :height="height"
               class="bg-transparent border-0"
               @mousedown="startDrawing" @mouseup="stopDrawing" @mousemove="draw"
               @touchstart="startDrawing" @touchend="stopDrawing" @touchmove="draw"
      ></canvas>
    </div>

    <div class="mt-2">
      <UButton @click="resetCanvas"
               label="پاک کردن"
               variant="outline"
               icon="i-heroicons-trash"
      />
    </div>
  </div>
</template>

<script setup>
import html2canvas from 'html2canvas';
import { ref, onMounted, onBeforeUnmount } from 'vue';

const canvas = ref(null);
const isDrawing = ref(false);
const ctx = ref(null);

const width = ref(460);
const height = ref(255);

const emit = defineEmits(['update:paintBase64']);

const capture = () => {
  const captureDiv = canvas.value;
  html2canvas(captureDiv).then(canvas => {
    const base64 = canvas.toDataURL('image/png');
    emit('update:paintBase64', base64)
  }).catch(error => {
    console.error('مشکلی پیش آمد!', error);
  });
}

const resetCanvas = () => {
  if (ctx.value) {
    ctx.value.clearRect(0, 0, canvas.value.width, canvas.value.height);
    emit('update:paintBase64', '')
  }
};

const updateCanvasSize = () => {
  if (window.innerWidth < 600) {
    width.value = 355;
    height.value = 255;
  } else {
    width.value = 460;
    height.value = 255;
  }
};

const startDrawing = (event) => {
  isDrawing.value = true;
  draw(event);
};

const stopDrawing = () => {
  isDrawing.value = false;
  if (ctx.value) {
    ctx.value.beginPath();
    capture();
  }
};

const draw = (event) => {
  if (!isDrawing.value || !ctx.value) return;

  event.preventDefault();

  const rect = canvas.value.getBoundingClientRect();
  let x, y;

  if (event.touches && event.touches.length > 0) {
    x = event.touches[0].clientX - rect.left;
    y = event.touches[0].clientY - rect.top;
  } else {
    x = event.clientX - rect.left;
    y = event.clientY - rect.top;
  }

  ctx.value.lineWidth = 5;
  ctx.value.lineCap = 'round';
  ctx.value.strokeStyle = 'black';

  ctx.value.lineTo(x, y);
  ctx.value.stroke();
  ctx.value.beginPath();
  ctx.value.moveTo(x, y);
};

onMounted(() => {
  ctx.value = canvas.value.getContext('2d');
  updateCanvasSize();
  window.addEventListener('resize', updateCanvasSize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateCanvasSize);
});
</script>

<style scoped>
canvas {
  width: 460px; /* Responsive width */
  height: 255px; /* Maintain aspect ratio */
  max-width: 460px;
}

@media (max-width: 600px) {
  canvas {
    width: 355px; /* Smaller canvas for mobile */
    height: 255px; /* Smaller canvas for mobile */
  }
}
</style>
