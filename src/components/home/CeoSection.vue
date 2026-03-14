<template>
  <section ref="reviewEl" class="h-screen w-full relative z-20 overflow-hidden review-section">
    <div ref="reviewCon" class="h-full w-full px-5 lg:p-[2vw] ">
      <div ref="top" class="bg-black hidden lg:block top-div h-1/2 w-[110%] absolute top-1 left-[-10%] z-5 top"
        style="transform-origin: bottom right; will-change: transform"></div>

      <div ref="bottom"
        class="bg-black hidden lg:block bottom-div h-1/2 w-[110%] absolute bottom-0 left-[-10%] z-5 bottom"
        style="transform-origin: top right; will-change: transform"></div>

      <Swiper :modules="[EffectFade, Autoplay]" effect="fade" :fadeEffect="{ crossFade: true }"
        :autoplay="{ delay: 4000, disableOnInteraction: false }" :loop="true" class="h-full w-full"
        @slideChangeTransitionStart="animateSlide">
        <SwiperSlide v-for="(slide, index) in slides" :key="index" class="py-15">
          <h3>Get to Know CEO.</h3>
          <div
            class="flex flex-col lg:flex-row h-full w-full items-center justify-center lg:justify-between text-center lg:text-start gap-3">
            <!-- Left Text -->
            <h4 class="font-normal text-[1.7vw] w-full lg:max-w-[40vw] mb-20">
              <span v-for="(word, i) in slide.words" :key="i" class="inline-block mr-2 leading-[1.2] overflow-hidden">
                <span class="inline-block text-clip">
                  {{ word }}
                </span>
              </span>
            </h4>

            <!-- Title & name -->
            <div>
              <h4>
                <span v-for="(word, i) in slide.titleWords" :key="`title-${index}-${i}`"
                  class="inline-block mr-1 overflow-hidden">
                  <span class="inline-block text-clip">
                    {{ word }}
                  </span>
                </span>
              </h4>
              <p>
                <span v-for="(word, i) in slide.nameWords" :key="`name-${index}-${i}`"
                  class="inline-block mr-1 overflow-hidden">
                  <span class="inline-block text-clip">
                    {{ word }}
                  </span>
                </span>
              </p>
            </div>

            <!-- Logo -->
            <!-- <div>
              <img :src="slide.logo" class="w-20 lg:w-[8vw]" alt="logo" loading="lazy" decoding="async" />
            </div> -->

            <!-- Image -->
            <div>
              <img :src="slide.image" class="w-20 lg:w-[18vw]" alt="person" loading="lazy" decoding="async" />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ref, onMounted, onBeforeUnmount } from "vue";

import img from "../../assets/images/enaara-logo-tr.png"

gsap.registerPlugin(ScrollTrigger);

const scrollTriggers = [];

// ✅ Slides data (You can add more slides here)
const slides = [
  {
    review: `"Lodhi Global Trading is led by a team of experienced professionals with deep expertise in international trade, sourcing premium salts, dry fruits, rice, edible oils, and minerals. Their knowledge ensures every shipment meets the highest standards."`,
    title: `Founder & CEO`,
    name: `Lodhi Global Trading`,
    logo: img,
    image: `/src/assets/images/co.jpeg`,
  },
  {
    review: `"With years of experience in global import-export markets, the team has successfully partnered with suppliers and clients across the USA, UK, UAE, Saudi Arabia, and Morocco. Their professionalism ensures smooth and timely delivery of all products."`,
    title: `Managing Director`,
    name: `Lodhi Global Trading`,
    logo: img,
    image: `/src/assets/images/co.jpeg`,
  },
  {
    review: `"The team’s expertise spans quality assurance, logistics, and customized solutions, ensuring every product — from Himalayan pink salt to premium dry fruits — is delivered with reliability and consistency worldwide."`,
    title: `Head of Operations`,
    name: `Lodhi Global Trading`,
    logo: img,
    image: `/src/assets/images/co.jpeg`,
  },
  {
    review: `"Committed to excellence, Lodhi Global Trading maintains rigorous standards in sourcing, packaging, and shipping. Their certified processes and dedicated professionals ensure clients receive trustworthy, high-quality products every time."`,
    title: `Quality Assurance Lead`,
    name: `Lodhi Global Trading`,
    logo: img,
    image: `/src/assets/images/co.jpeg`,
  },
];

const reviewEl = ref(null);
const top = ref(null);
const bottom = ref(null);
const reviewCon = ref(null);

onMounted(() => {
  if (!reviewEl.value || !top.value || !bottom.value || !reviewCon.value) return;

  ScrollTrigger.matchMedia({
    // ✅ DESKTOP ONLY
    "(min-width: 1024px)": () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: reviewEl.value,
          start: "top 70%",
          end: "top -100%",
          scrub: true,
          ease: "none",
        },
      });

      tl.to(
        top.value,
        {
          rotate: 100,
          ease: "none",
        },
        0
      ).to(
        bottom.value,
        {
          rotate: -100,
          ease: "none",
        },
        0
      );

      gsap.fromTo(
        reviewCon.value,
        { y: "-40%" },
        {
          y: "0%",
          ease: "none",
          scrollTrigger: {
            trigger: reviewEl.value,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
          },
        }
      );

      const pinSt = ScrollTrigger.create({
        trigger: reviewEl.value,
        start: "top top",
        end: "bottom top",
        pin: true,
        scrub: true,
      });

      scrollTriggers.push(pinSt);
    },

    // ❌ MOBILE / TABLET — NO SCROLL ANIMATIONS
    "(max-width: 1023px)": () => {
      gsap.set([top.value, bottom.value, reviewCon.value], {
        clearProps: "all",
      });
    },
  });

  // initial text animation
  animateSlide({
    activeIndex: 0,
    slides: reviewEl.value.querySelectorAll(".swiper-slide"),
  });
});


onBeforeUnmount(() => {
  scrollTriggers.forEach((st) => st.kill());
  ScrollTrigger.getAll().forEach((t) => {
    if (t.vars?.trigger === reviewEl.value) {
      t.kill();
    }
  });
});

// Split words for animation
slides.forEach((s) => {
  s.words = s.review.trim().split(/\s+/);
  s.titleWords = s.title.trim().split(/\s+/);
  s.nameWords = s.name.trim().split(/\s+/);
});

// Animate text when slide changes
const animateSlide = (swiper) => {
  const currentSlide = swiper.slides[swiper.activeIndex];
  const words = currentSlide.querySelectorAll(".text-clip");

  gsap.fromTo(
    words,
    { yPercent: 100 },
    {
      yPercent: 0,
      duration: 1,
      delay: 0.2,
      ease: "power3.out",
      stagger: 0.02,
    }
  );
};
</script>

<style scoped>
.review-section {
  background-color: #f3efeb;
  /* background: radial-gradient(46.17% 82.08% at 50% 50%, #01239B 0%, #000000 100%); */
}

/* .top {
  animation: reveal 10s alternate-reverse infinite;
}

.bottom {
  animation: reveal2 10s alternate-reverse infinite;
}

@keyframes reveal {
  to {
    transform: rotate(0deg);
  }

  from {
    transform: rotate(100deg);
  }
}

@keyframes reveal2 {
  to {
    transform: rotate(0deg);
  }

  from {
    transform: rotate(-100deg);
  }
} */
</style>
