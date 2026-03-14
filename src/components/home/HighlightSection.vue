<template>
  <div ref="slider" class="slider relative h-screen overflow-hidden z-80">
    <!-- Slides -->
    <div class="slider-slides relative h-full z-[1]">
      <div v-for="(slide, i) in slides" :key="i"
        class="slide absolute left-1/2 top-1/2 w-[150vmax] h-[150vmax] -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden"
        :class="[
          `slide-${i + 1}`,
          { 'active-slide': currentSlide === i },
          { 'prev-slide': prevSlide === i },
          { 'active-slide-prev': activePrev && currentSlide === i },
        ]" :data-slide="i + 1">

        <div
          class="inner-slide px-5 lg:px-[2vw] absolute left-1/2 top-1/2 w-screen h-screen -translate-x-1/2 -translate-y-1/2 bg-center bg-cover">
          <!-- IMAGE -->
          <img :src="slide.image" class="absolute inset-0 object-over w-full h-full" alt="" />

          <div class="absolute inset-0 bg-black/50 z-10"></div>

          <!-- PROGRESS BAR -->
          <div
            class="progress-bar absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[1px] w-full bg-white/20 overflow-hidden">
            <div :key="currentSlide" class="progress-fill h-full bg-white origin-left"
              :style="{ animationDuration: slideDuration + 'ms' }"></div>
          </div>

          <!-- SLIDE TEXT CONTENT -->
          <div
            class="slide-content relative z-10 flex flex-col lg:flex-row items-start justify-start pt-[85%] lg:pt-0 lg:items-center lg:justify-between h-full w-full text-white">
            <div class="overflow-hidden">
              <h3 class="lg:mt-[4vw]">Highlighted Qualities</h3>
            </div>
            <div class="lg:mt-[4vw]">
              <!-- Heading -->
              <div class="overflow-hidden">
                <h2 class="slider-heading font-bold" :class="{ 'text-active': currentSlide === i }">
                  {{ slide.heading }}
                </h2>
              </div>

              <!-- Description -->
              <div class="overflow-hidden absolute bottom-20 lg:bottom-10">
                <p class="slide-text" :class="{ 'text-active': currentSlide === i }" v-html="slide.text"></p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    heading: "We are dedicated to Doing our work for you",
    text: "Lodhi Global Trading® is a leading international trading company, offering the highest quality salts and salt products. We proudly promote and export our premium locally manufactured brands to the USA, UK, Morocco, Saudi Arabia, and UAE.",
    image: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW1wb3J0JTIwZXhwb3J0fGVufDB8fDB8fHww",
  },
  {
    heading: "Legally Registered & Certified",
    text: "We are fully registered in Pakistan, with our headquarters in Islamabad, and certified by the Islamabad Chamber of Commerce, ensuring trusted and compliant international trade.",
    image: "https://media.istockphoto.com/id/1457592404/photo/shipment-worker-pointing-at-shipping-schedule-on-tablet-computer-explain-to-colleague-about.webp?a=1&b=1&s=612x612&w=0&k=20&c=CUAlMj1K3suJCsOB05KdQwN-RoM1nDwjDN9v4SflQH8=",
  },
  {
    heading: "Customized Products & Fast Delivery",
    text: "We provide fully customized salt solutions for your business needs. With a focus on fast, safe, and reliable delivery, our team is available 24/7 to support our valued international clients.",
    image: "https://images.unsplash.com/photo-1651002624194-b262e618a319?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW1wb3J0JTIwZXhwb3J0JTIwY3V0b21pemV8ZW58MHx8MHx8fDA%3D",
  }
];


const currentSlide = ref(0);
const prevSlide = ref(null);
const activePrev = ref(false);
const slider = ref(null);

const slideDuration = 6000;
let autoSlideInterval = null;

// lg breakpoint
const minWidth = 1024;

const goNext = () => {
  prevSlide.value = currentSlide.value;
  currentSlide.value = (currentSlide.value + 1) % slides.length;
  activePrev.value = true;

  setTimeout(() => {
    activePrev.value = false;
  }, 50);
};

const initScrollAnimations = () => {
  if (!slider.value) return;
  if (window.innerWidth < minWidth) return; // ❌ no scroll animations on small screens

  // Fade in on scroll
  gsap.to(slider.value, {
    opacity: 1,
    duration: 1,
    scrollTrigger: {
      trigger: slider.value,
      start: "top 80%",
    },
  });

  // Pin slider
  ScrollTrigger.create({
    trigger: slider.value,
    start: "top top",
    end: "bottom 80%",
    pin: true,
    scrub: true,
  });

  // Vertical reveal
  gsap.fromTo(
    ".slider-slides",
    { yPercent: -100 },
    {
      yPercent: 0,
      ease: "none",
      scrollTrigger: {
        trigger: slider.value,
        start: "top bottom",
        end: "bottom bottom",
        scrub: true,
      },
    }
  );

  gsap.fromTo(
    ".slide-content h3",
    { yPercent: 100 },
    {
      yPercent: 0,
      ease: "power2.inOut",
      duration: 3,
      scrollTrigger: {
        trigger: slider.value,
        start: "top center",
        end: "top 45%",
        scrub: 3,
      },
    }
  );
};

onMounted(() => {
  // ✅ Slider autoplay always runs
  autoSlideInterval = setInterval(goNext, slideDuration);

  // ✅ Scroll animations only on lg+
  initScrollAnimations();

  // Optional: re-init on resize
  window.addEventListener("resize", () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    initScrollAnimations();
  });
});

onBeforeUnmount(() => {
  if (autoSlideInterval) clearInterval(autoSlideInterval);
  ScrollTrigger.getAll().forEach((t) => t.kill());
});
</script>


<style scoped>
/* CLIP-PATH SLIDE EFFECT */
.slide {
  clip-path: circle(30px at 120vw 50%);
  transition: clip-path 0s 1.9s;
}

.slide.prev-slide {
  clip-path: circle(30px at 30vw 50%);
}

.slide.active-slide {
  z-index: 1;
  transition: clip-path 2.3s cubic-bezier(0.77, 0, 0.175, 1);
  clip-path: circle(120vmax at 120vw 50%);
}

.slide.active-slide.active-slide-prev {
  clip-path: circle(120vmax at 30vw 50%);
}

/* PROGRESS BAR */
.progress-fill {
  width: 0%;
  animation-name: progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@keyframes progress {
  from {
    width: 0%;
  }

  to {
    width: 100%;
  }
}

/* TEXT REVEAL */
.slider-heading,
.slide-text {
  transform: translateY(100%);
  transition: transform 0.8s cubic-bezier(0.77, 0, 0.175, 1);
}

.text-active {
  transform: translateY(0);
}
</style>
