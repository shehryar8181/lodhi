<script setup>
import { RouterView } from "vue-router";
import HeaderComponent from "./components/layout/HeaderComponent.vue";
import FooterComponent from "./components/layout/FooterComponent.vue";
import Preloader from "./components/common/Preloader.vue";
import { ref, watchEffect, onMounted, onUnmounted } from "vue";
import { VueLenis } from "lenis/vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const lenisRef = ref();

const lenisOptions = {
  lerp: 0.04,
  // smoothWheel: true,
  // smoothTouch: false,
  // orientation: "vertical",
  // gestureOrientation: "vertical",
  // touchMultiplier: 1.5,
  // autoSize: true,
  // virtualScroll: true,
};

let updateFn = null;

watchEffect((onInvalidate) => {
  if (!lenisRef.value?.lenis) return;

  lenisRef.value.lenis.on("scroll", ScrollTrigger.update);

  updateFn = (time) => {
    lenisRef.value.lenis.raf(time * 1000);
  };
  gsap.ticker.add(updateFn);

  gsap.ticker.lagSmoothing(0);

  onInvalidate(() => {
    if (updateFn) {
      gsap.ticker.remove(updateFn);
    }
  });
});

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);
});

onUnmounted(() => {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  if (updateFn) {
    gsap.ticker.remove(updateFn);
  }
});
</script>

<template>
  <main>
    <Preloader />
    <VueLenis root ref="lenisRef" :options="{ ...lenisOptions, autoRaf: false }" />
    <HeaderComponent />
    <RouterView />
    <FooterComponent />
  </main>
</template>
