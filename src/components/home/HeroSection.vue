<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const videoRef = ref(null);
const section = ref(null);

const heading = ref(null);
const rightText = ref(null);

const headingText = "Connecting Markets, Delivering Value.";
const splitHeading = headingText.split(" ");

let tl = null;
let introTl = null;
let handleMouseMove = null;

// Minimum width to enable animations (lg breakpoint ~1024px)
const minWidth = 1024;

const introAnimation = () => {
  const headingWords = heading.value.querySelectorAll(".word-inner");
  const rightWords = rightText.value.querySelectorAll(".word-inner");

  introTl = gsap.timeline({
    delay: 3,
    defaults: { ease: "power1.out" },
  });

  introTl
    .to(headingWords, {
      y: "0%",
      stagger: 0.02,
      duration: 0.3,
    })
    .to(
      videoRef.value,
      {
        opacity: 1,
        duration: 0.3,
      },
      "-=0.1"
    )
    .to(
      rightWords,
      {
        y: "0%",
        stagger: 0.008,
        duration: 0.3,
      },
      "-=0.1"
    );
}

const initAnimations = () => {
  const wrapperEl = videoRef.value;
  const sectionEl = section.value;

  if (!wrapperEl || !sectionEl) return;
  if (window.innerWidth < minWidth) return; // Only run for large screens

  gsap.registerPlugin(ScrollTrigger);



  tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: "top top",
      end: "+=100%",
      pin: true,
      pinReparent: false,
      scrub: true,
    },
  });

  tl.fromTo(
    wrapperEl,
    {
      scale: 0.4,
      borderRadius: "4vw",
      rotateX: 1,
      rotateY: 0,
      rotateZ: -1,
      transformPerspective: 1000,
    },
    {
      scale: 1,
      borderRadius: "0px",
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      ease: "none",
    }
  );

  /* ------------------------------
     MOUSE MOVE TILT DISABLED
     Uncomment below to enable again
  ------------------------------ */
  /*
  handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 5;
    const y = (e.clientY / window.innerHeight - 0.5) * 5;

    const progress = tl?.scrollTrigger?.progress ?? 0;

    const tiltX = 1 * (1 - progress) - y * (1 - progress);
    const tiltY = x * (1 - progress);
    const tiltZ = -1 * (1 - progress);

    gsap.to(wrapperEl, {
      rotateX: tiltX,
      rotateY: tiltY,
      rotateZ: tiltZ,
      duration: 0.2,
      ease: "none",
    });
  };

  window.addEventListener("mousemove", handleMouseMove);
  */
};

const killAnimations = () => {
  if (tl) tl.kill();
  ScrollTrigger.getAll().forEach((t) => {
    if (t.vars?.trigger === section.value) t.kill();
  });
  /* Remove mousemove listener only if enabled
  if (handleMouseMove) window.removeEventListener("mousemove", handleMouseMove);
  */
};

onMounted(() => {
  initAnimations();
  introAnimation();

  // Optional: re-check on window resize
  window.addEventListener("resize", () => {
    killAnimations();
    initAnimations();
  });
});

onUnmounted(() => {
  killAnimations();
});
</script>




<template>
  <div>
    <section ref="section"
      class="hero-section h-screen w-full px-5 lg:px-[2vw] relative z-20 bg-white flex flex-col md:flex-row items-center justify-center lg:justify-between gap-15 overflow-hidden py-20 lg:py-[10vw]">
      <h1 ref="heading"
        class="relative z-10 font-semibold text-white text-center lg:text-start w-full leading-none lg:max-w-[30vw]">
        <span v-for="(word, i) in splitHeading" :key="i" class="word-wrap">
          <span class="word-inner">{{ word }}</span>
        </span>
      </h1>

      <div ref="videoRef"
        class="video-container overflow-hidden rounded-3xl w-full lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10">
        <video class="hero-video h-[130vh] w-full object-cover pointer-events-none" autoplay muted loop playsinline
          preload="metadata" src="../../assets/images/trading.mp4" decoding="async"></video>
      </div>

      <h4 ref="rightText" class="lg:max-w-[24vw] font-light text-black text-center lg:text-start relative z-4">
        <span
          v-for="(word, i) in 'Engineered for Excellence. We create seamless trading experiences that build lasting partnerships.'.split(' ')"
          :key="i" class="word-wrap">
          <span class="word-inner">{{ word }}</span>
        </span>
      </h4>
    </section>

    <section class="sticky top-0 h-screen z-20">
      <div class="relative flex h-full items-center justify-center">
        <div class="heading-con absolute inset-0 px-5 lg:px-[2vw]" />
        <h1
          class="heading-bg relative w-full lg:max-w-[85vw] text-center text-6xl lg:text-[7.5vw] font-normal lg:font-bold leading-none tracking-tighter text-transparent bg-cover bg-center bg-clip-text ">
          Engineered for Excellence.
          We create seamless trading experiences that build lasting partnerships.
        </h1>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  /* background: radial-gradient(46.17% 82.08% at 50% 0%, #012547 0%, #000 100%); */
  background-color: #125BAA;
  /* background-image: url("https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3JhZGllbnQlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww");
  background-size: cover;
  background-position: center; */
  /* background: radial-gradient(46.17% 82.08% at 50% 0%, #fff 0%, #000 100%); */
  /* background: linear-gradient(135deg,
      #FAF7F4 0%,
      #E6D3C1 50%,
      #C4B6A6 100%); */

}

h4,
h1 {
  /* mix-blend-mode: difference; */
  color: #000;
}

.heading-bg {
  background-image: url("https://plus.unsplash.com/premium_photo-1666855824562-26a49abf15a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhY2slMjBhYnN0cmFjdHxlbnwwfHwwfHx8MA%3D%3D");
  color: #ffffff15;
}

.heading-con {
  background-color: var(--second-primary);
}

.hero-section::before {
  content: "";
  position: absolute;
  top: -60%;
  left: -35%;
  width: 90%;
  height: 180%;
  background: var(--grad-color);
  /* background: radial-gradient(46.17% 82.08% at 50% 0%, #e49069 0%, #000 100%); */
  /* box-shadow: 0 40px 80px rgba(0, 0, 0, 0.691),
    inset 0 0 120px rgba(255, 255, 255, 0.05); */
  backdrop-filter: blur(6px);
  transform: rotate(30deg);
  z-index: 1;
}

.hero-section::after {
  content: "LODHI GLOBAL TRADING";
  position: absolute;
  bottom: 6%;
  left: 2%;
  width: 100%;
  font-size: 8vw;
  line-height: 100%;
  transform: scale(1, 2);
  font-weight: 900;
  opacity: 1.5;
  z-index: 1;
  color: rgb(28, 29, 29);
  mix-blend-mode: difference;
  pointer-events: none;
}

@media (max-width: 992px) {
  .hero-section::after {
    content: "ENAARA REAL ESTATE";
    position: absolute;
    bottom: 6%;
    left: 2%;
    width: 100%;
    font-size: 8.5vw;
    line-height: 100%;
    transform: scale(1, 5);
    font-weight: 900;
    opacity: 0.05;
    z-index: 1;
    color: #fff;
    mix-blend-mode: difference;
    pointer-events: none;
  }
}

.word-wrap {
  display: inline-block;
  overflow: hidden;
  margin-right: 0.35em;
}

.word-inner {
  display: inline-block;
  transform: translateY(100%);
  will-change: transform;
}

.video-container {
  will-change: transform;
  opacity: 0
}


/* .video-container .hero-video {
  transform: rotateX(3deg) rotateY(-2deg) rotateZ(0deg);
  transform-style: preserve-3d;
  border-radius: 1.5rem;
  overflow: hidden;
} */
</style>
