<template>
  <section ref="tech" class="tech-stack relative z-70 py-20 px-5 lg:py-[10vw] lg:px-[2vw] top-[-30%]">
    <div class="flex flex-col lg:flex-row items-start justify-between">
      <!-- Left Label -->
      <div class="lg:sticky top-1/2">
        <h4 class="text-black text-[16px] lg:text-[1.3vw] mb-10">OUR SKILLS
        </h4>
      </div>

      <div class="flex justify-between w-full lg:w-2/3">
        <!-- Center Text List -->
        <div ref="textWrapper" class="flex flex-col gap-[1.5vw]">
          <div v-for="(item, i) in techItems" :key="i" class="overflow-hidden">
            <h2 class="tech-title lg:text-[4vw] mb-2 lg:mb-0 font-bold">
              {{ item.name }}
            </h2>
          </div>
        </div>

        <!-- Right Logo (SCROLLING EFFECT) -->
        <div
          class="sticky top-1/2 h-20 lg:h-[20vw] w-[23vw] overflow-hidden flex items-center justify-center rounded-2xl!">
          <div ref="logoTrack" class="relative w-full h-full rounded-2xl!">
            <img v-for="(item, i) in techItems" :key="i" :src="item.logo"
              class="absolute inset-0 aspect-1/1 object-cover m-auto w-80 lg:w-70 rounded-2xl!" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({
  ignoreMobileResize: true,
});

import img1 from "../../assets/images/team.avif"
import img2 from "../../assets/images/work.webp"
import img3 from "../../assets/images/24-7.jpg"
import img4 from "../../assets/images/guranted.avif"
import img5 from "../../assets/images/affordable.avif"



const tech = ref(null);
const textWrapper = ref(null);
const logoTrack = ref(null);

const activeIndex = ref(0);
let logos = [];
const itemSTs = [];

const techItems = [
  { name: "Certified Team", logo: img1 },
  { name: "Efficient Work", logo: img2 },
  { name: "24/7 Availability", logo: img3 },
  { name: "Quality Guaranteed", logo: img4 },
  { name: "Affordable Price/Price Competitiveness", logo: img5 },
 
];


onMounted(() => {
  const titles = textWrapper.value.querySelectorAll(".tech-title");
  logos = logoTrack.value.querySelectorAll("img");

  gsap.set(logos, { yPercent: 100, opacity: 0 });
  gsap.set(logos[0], { yPercent: 0, opacity: 1 });

  const activateByIndex = (index) => {
    if (index === activeIndex.value) return;

    const prevLogo = logos[activeIndex.value];
    const currentLogo = logos[index];
    activeIndex.value = index;

    gsap.to(titles, { color: "#000", opacity: 0.5, duration: 0 });
    gsap.to(titles[index], { color: "#000", opacity: 1, duration: 0 });

    const tl = gsap.timeline({ defaults: { duration: 0.45, ease: "power2.out" } });

    if (prevLogo) {
      tl.to(prevLogo, { yPercent: -100, opacity: 0 }, 0);
    }

    tl.fromTo(
      currentLogo,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1 },
      0
    );
  };

  titles.forEach((el, index) => {
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 60%", // safer for mobile
      end: "bottom center",
      onEnter: () => activateByIndex(index),
      onEnterBack: () => activateByIndex(index),
    });

    itemSTs.push(st);
  });

  // // 🔧 MOBILE VIEWPORT FIX
  // const refreshST = () => ScrollTrigger.refresh(true);

  // window.addEventListener("resize", refreshST);
  // window.addEventListener("orientationchange", refreshST);

  // if (window.visualViewport) {
  //   window.visualViewport.addEventListener("resize", refreshST);
  // }

  // // cleanup refs
  // tech.value._refreshST = refreshST;
});

onBeforeUnmount(() => {
  itemSTs.forEach((st) => st.kill());

  const refreshST = tech.value?._refreshST;
  if (!refreshST) return;

  window.removeEventListener("resize", refreshST);
  window.removeEventListener("orientationchange", refreshST);

  if (window.visualViewport) {
    window.visualViewport.removeEventListener("resize", refreshST);
  }
});
</script>



<style scoped>
.tech-title {
  line-height: 1.1;
}

.tech-stack {
  /* background: linear-gradient(300.27deg, #fff 41.63%, #000 111.85%); */
  /* background: linear-gradient(135deg,
      #FAF7F4 0%,
      #E6D3C1 50%,
      #C4B6A6 100%); */

  background: var(--grad-color)
}
</style>
