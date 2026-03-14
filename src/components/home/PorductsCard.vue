<template>
  <section>
    <div v-for="(project, i) in projects" :key="i" :ref="(el) => (cardEls[i] = el)"
      class="card p-5 lg:p-[3vw] h-screen relative w-full flex flex-col lg:flex-row items-center justify-start gap-5 overflow-hidden z-60"
      :style="getCardStyle(i)">
      <!-- Left Side -->
      <div class="w-full">
        <h1 class="font-bold text-5xl lg:text-[6vw] shrink-0 absolute top-10 lg:top-[3vw] left-5 lg:left-[3vw]">
          {{ String(i + 1).padStart(2, "0") }}
        </h1>
        <div class="flex w-full mt-20 lg:mt-[6vw]">
          <div class="w-full lg:max-w-[40vw]">
            <h1 class="title font-bold text-3xl lg:text-[4vw] mb-4 lg:mb-[1vw] leading-none">
              <span v-for="(word, wIndex) in splitTitle(project.title)" :key="wIndex"
                class="project-word-wrap overflow-hidden leading-none">
                <span class="project-word-inner leading-none">{{ word }}</span>
              </span>
            </h1>

            <h3 class="sub-title lg:font-semibold text-[20px] mb-2">
              <span v-for="(word, wIndex) in splitSubTitle(project.subtitle)" :key="wIndex"
                class="project-word-wrap overflow-hidden">
                <span class="project-word-inner">{{ word }}</span>
              </span>
            </h3>
            <!-- <h3 class="sub-title lg:font-semibold text-[20px] mb-2">{{ project.subtitle }}</h3> -->
            <hr class="my-3 opacity-20">

            <p class="desc text-base mb-6 font-normal">
              <RouterLink to="" v-for="(word, wIndex) in splitDesc(project.description)" :key="wIndex"
                class="project-word-wrap overflow-hidden">
                <span class="project-word-inner">{{ word }}</span>
              </RouterLink>
            </p>

            <!-- <p class="desc text-base mb-6 font-thin">{{ project.description }}</p> -->
            <RouterLink to=""
              class="border border-[#fff] text-white! bg-[#c48888] w-full text-[14px] py-2 px-4 lg:text-[0.9vw]! font-light! lg:py-[.5vw] lg:px-[1.5vw] rounded-[8px] lg:rounded-[.3vw]">
              {{ project.cta }}
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Right Side -->
      <div class="lg:mt-[6vw] flex justify-end w-full">
        <img :src="project.image" class="w-full h-80 lg:w-[40vw] lg:h-[35vw] rounded-[2vw] object-cover" alt="">
        <!-- <video :src=" project.image" autoplay muted loop preload="metadata" decoding="async"
          class="w-full h-[70vh] rounded-[2vw] object-cover"></video> -->
      </div>
    </div>
  </section>
</template>


<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import project2 from "../../assets/images/m1.jpg";
import img1 from "@/assets/images/madi.png";
import img2 from "@/assets/images/swiss.png";

const projects = [
  {
    title: "Pink Salt",
    subtitle: "Culinary, Wellness, Natural Mineral Source",
    description:
      "Premium pink salt, naturally mineral-rich, versatile for culinary, health, and beauty applications, sourced sustainably for high-quality import and export worldwide.",
    cta: "View Product",
    image: "https://plus.unsplash.com/premium_photo-1726079119122-eea1b0741c6f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGluayUyMHNhbHR8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Animal Salt",
    subtitle: "Livestock Nutrition & Health Support",
    description:
      "Specially formulated animal salt, supporting livestock health and nutrition, enhancing performance and wellbeing, ideal for global trade and large-scale agricultural distribution.",
    cta: "View Product",
    image: "https://www.khananinternationaltraders.com/uploads/all/himalayan-salt-animal-licks.webp",
  },
  {
    title: "Health Salt",
    subtitle: "Human Wellness & Mineral Enrichment",
    description:
      "Fortified health salt, enriched with essential minerals, designed to support human wellness and nutrition, meeting high-quality standards for global supply chains.",
    cta: "View Product",
    image: "https://www.khananinternationaltraders.com/uploads/all/1665247959.webp",
  },
  {
    title: "Black Salt",
    subtitle: "Culinary Flavor & Medicinal Benefits",
    description:
      "Natural black salt with distinctive flavor and health benefits, used in culinary and medicinal applications, sourced for consistent quality in international trade.",
    cta: "View Product",
    image: "https://www.khananinternationaltraders.com/uploads/all/1664976817.png",
  },
  {
    title: "Bath Salt",
    subtitle: "Wellness, Relaxation, Spa Solutions",
    description:
      "Relaxing and therapeutic bath salts, infused with minerals, for rejuvenation and wellness, perfect for international wellness and spa markets.",
    cta: "View Product",
    image: "https://www.khananinternationaltraders.com/uploads/all/himalayan-bath-salt.webp",
  }
];


const cardEls = ref([]);

/* ✅ alternating gradient */
const getCardStyle = (index) => {
  const isEven = index % 2 === 0;

  return {
    background: isEven
      ? "linear-gradient(94deg, rgb(49, 57, 169) 0%, rgba(255, 255, 255, 1) 100%)" // blue LEFT
      : "linear-gradient(94deg, rgb(49, 57, 169) 0%, rgba(255, 255, 255, 1) 100%)", // blue RIGHT
  };
};

const scrollTriggers = [];

const splitTitle = (title) => title.split(" ");
const splitSubTitle = (subTitle) => subTitle.split(" ");
const splitDesc = (description) => description.split(" ");

onMounted(() => {
  ScrollTrigger.matchMedia({
    // ✅ Desktop only
    "(min-width: 1024px)": () => {
      cardEls.value.forEach((card, i) => {
        if (i === projects.length - 1) return;
        if (!card) return;

        const rotation = i % 2 === 0 ? -10 : 10;

        const tween = gsap.to(card, {
          scale: 0.7,
          borderRadius: "5vw",
          rotate: rotation,
          transformOrigin: "center center",
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top top",
            endTrigger: cardEls.value[i + 1],
            end: "top top",
            scrub: true,
            pin: true,
            pinSpacing: false,
          },
        });

        scrollTriggers.push(tween.scrollTrigger);
      });

      cardEls.value.forEach((card) => {
        /* ---------- TITLE ---------- */
        const titleWords = card.querySelectorAll(".title .project-word-inner");

        gsap.fromTo(
          titleWords,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            stagger: 0.02,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card.querySelector(".title"),
              start: "top 70%",
              end: "top 70%",
              scrub: false,
            },
          }
        );

        /* ---------- SUB TITLE ---------- */
        const subTitleWords = card.querySelectorAll(".sub-title .project-word-inner");

        gsap.fromTo(
          subTitleWords,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            stagger: 0.015,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card.querySelector(".sub-title"),
              start: "top 75%",
              end: "top 75%",
              scrub: false,
            },
          }
        );

        /* ---------- DESCRIPTION ---------- */
        const descWords = card.querySelectorAll(".desc .project-word-inner");

        gsap.fromTo(
          descWords,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            stagger: 0.008,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card.querySelector(".desc"),
              start: "top 80%",
              end: "top 80%",
              scrub: false,
            },
          }
        );
      });
    },
  });
});



onBeforeUnmount(() => {
  scrollTriggers.forEach((st) => st.kill());
  ScrollTrigger.getAll().forEach((t) => {
    if (cardEls.value.some((card) => t.vars?.trigger === card)) {
      t.kill();
    }
  });
});
</script>


<style scoped>
.card {
  will-change: transform;
  color: #000;
}

.project-word-wrap {
  display: inline-block;
  overflow: hidden;
  margin-right: 0.3em;
}

.project-word-inner {
  display: inline-block;
  /* transform: translateY(100%); */
  will-change: transform;
}
</style>
