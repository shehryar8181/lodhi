<template>
  <Transition name="preloader-fade">
    <div v-if="!isLoaded" class="preloader" :style="{ opacity: isLoaded ? 0 : 1 }">
      <div class="preloader-content">
        <div class="preloader-progress">
          <div class="preloader-progress-bar" :style="{ width: `${progress}%` }"></div>
        </div>
        <div class="preloader-text">{{ progress }}%</div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { onMounted, onUnmounted, watch, nextTick } from 'vue'
import { usePreloader } from '@/composables/usePreloader'

const { isLoaded, progress, loadAllAssets } = usePreloader()

let originalOverflow = ''
let originalHtmlOverflow = ''

const lockScroll = () => {
  originalOverflow = document.body.style.overflow
  originalHtmlOverflow = document.documentElement.style.overflow
  document.body.style.overflow = 'hidden'
  document.documentElement.style.overflow = 'hidden'
}

const unlockScroll = () => {
  document.body.style.overflow = originalOverflow || ''
  document.documentElement.style.overflow = originalHtmlOverflow || ''
}

watch(isLoaded, (loaded) => {
  if (loaded) {
    nextTick(() => {
      setTimeout(() => {
        unlockScroll()
      }, 500)
    })
  }
})

onMounted(async () => {
  lockScroll()
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 200))
  await loadAllAssets()
})

onUnmounted(() => {
  unlockScroll()
})
</script>

<style scoped>
.preloader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000000;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: opacity;
}

.preloader-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.preloader-progress {
  width: 300px;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 1px;
  overflow: hidden;
}

.preloader-progress-bar {
  height: 100%;
  background-color: #ffffff;
  transition: width 0.3s ease;
  will-change: width;
}

.preloader-text {
  color: #ffffff;
  font-size: 14px;
  font-weight: 400;
  font-family: 'Inter', sans-serif;
}

.preloader-fade-enter-active,
.preloader-fade-leave-active {
  transition: opacity 0.5s ease;
}

.preloader-fade-enter-from,
.preloader-fade-leave-to {
  opacity: 0;
}
</style>

