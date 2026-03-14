  <template>
    <section class="relative -top-1 z-20 lg:px-[2vw] py-20 lg:py-[3vw] lg:h-[270vh] counter-section">
      <h3 class="text-center text-black font-semibold lg:text-[3vw] capitalize">
        Where Quality Meets Commitment </h3>

      <div class="lg:hidden flex overflow-auto gap-8 mt-12 px-5">
        <div v-for="(heading, i) in headings" :key="i" class="flex flex-col min-w-[280px]">
          <!-- Number -->
          <h1 class="text-7xl mb-0 font-black text-black leading-none">
            {{ numbers[i] }}
          </h1>

          <!-- Image -->
          <img :src="images[i]" class="w-full aspect-[4/3] rounded-2xl object-cover tilted-card" loading="lazy"
            decoding="async" />

          <!-- Heading -->
          <h3 class="text-3xl my-3 lg:text-[6vw] font-bold text-black capitalize leading-none">
            {{ heading }}
          </h3>

          <!-- Paragraph -->
          <p class="text-base text-black/80 lg:max-w-[90%]">
            {{ paragraphs[i] }}
          </p>
        </div>
      </div>


      <div class="hidden lg:grid grid-cols-3 gap-[3vw] lg:sticky top-20 left-0 h-[80vh]">
        <!-- Left: Headings -->
        <div class="relative flex flex-col justify-center">
          <div class="overflow-hidden h-[14vw] flex items-center justify-center relative">
            <h3 v-for="(heading, i) in headings" :key="i" ref="headingEls"
              class="text-center capitalize leading-none text-black text-[3vw] font-semibold absolute opacity-0 translate-y-full transition-all duration-500">
              {{ heading }}
            </h3>
          </div>
        </div>

        <!-- Center: Images & Numbers -->
        <div class="relative flex items-center justify-center">
          <!-- Background Images -->
          <div class="tilted-card-wrapper absolute z-10 w-full aspect-[12/8]">
            <img v-for="(img, i) in images" :key="i" ref="imageEls" :src="img" loading="lazy" decoding="async"
              class="tilted-card absolute w-full h-full rounded-2xl object-cover object-center opacity-0 transition-opacity duration-700" />
          </div>

          <!-- Numbers: independent, each with own absolute positioning -->
          <div v-for="(num, i) in numbers" :key="i" class="absolute top-1/2 left-1/2">
            <h1 ref="numberEls"
              class="text-[var(--second-primary)] lg:text-[10vw] font-semibold absolute whitespace-nowrap">
              {{ num }}
            </h1>
          </div>
        </div>

        <!-- Right: Paragraphs -->
        <div class="relative flex flex-col justify-center">
          <div class="overflow-hidden h-[10vw] flex items-center justify-center relative">
            <p v-for="(text, i) in paragraphs" :key="i" ref="paragraphEls"
              class="text-center text-black absolute opacity-0 translate-y-full transition-all duration-500">
              {{ text }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const scrollTriggers = [];

const headings = [
  "Happy Clients",
  "Expert Staff",
  "Professional Treatments",
  "Luxury Experience",
  "Trusted Excellence",
];

const images = [
  "https://media.istockphoto.com/id/513648355/photo/warehouse-team-smiling-at-camera-showing-thumbs-up.webp?a=1&b=1&s=612x612&w=0&k=20&c=-2mVbGYK0xwyGwlgEi6T_F627KVycXRimL8amHOxya8=", // salon makeup
  "https://media.istockphoto.com/id/2217098617/photo/happy-male-manager-in-distribution-warehouse.webp?a=1&b=1&s=612x612&w=0&k=20&c=xO7_YiUToJ6ie5PtHb2sh7O6uPLs_tF5uOQqIMexOnU=", // hair styling
  "https://media.istockphoto.com/id/2185128183/photo/robotics-engineers-smiling-together-in-a-modern-factory.webp?a=1&b=1&s=612x612&w=0&k=20&c=3YQmoCOkLZh6SkleD64YTvb9mI0CIygRhAFbcHGFFxo=", // facial
  "https://images.unsplash.com/photo-1739877907105-2e578ee67bca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRydXN0JTIwaW1wb3J0JTIwZXhwb3J0fGVufDB8fDB8fHww", // luxury salon
  "https://media.istockphoto.com/id/2162659885/photo/handshake-agreement-and-teamwork-for-people-in-warehouse-meeting-and-deal-for-supply-chain.webp?a=1&b=1&s=612x612&w=0&k=20&c=m1Dy9BZEuYpiBwDkW2jkkvCbVbxhJSH9AMGzdtZLVa8=", // client trust
];

const paragraphs = [
  "Thousands of clients who trust us with their goods.",
  "Highly trained professionals delivering flawless results every time.",
  "Experts in sourcing, QA, logistics, and client relations delivering reliable solutions.",
  "Experience premium quality and seamless service with Lodhi Global Trading.",
  "We uphold the highest standards of trust and quality, delivering reliable products and services that clients worldwide can depend on.",
];

const numbers = ["5,000+", "15+", "50+", "10+", "100%"];


const headingEls = ref([]);
const imageEls = ref([]);
const paragraphEls = ref([]);
const numberEls = ref([]);

onMounted(() => {
  const totalSlides = headings.length;
  const numberSpacing = 180;

  // Headings & paragraphs initial
  gsap.set(headingEls.value[0], { y: 0, opacity: 1 });
  gsap.set(paragraphEls.value[0], { y: 0, opacity: 1 });
  gsap.set(imageEls.value[0], { opacity: 1 });

  // Numbers: initial stack
  numberEls.value.forEach((el, i) => {
    gsap.set(el, {
      y: (i - 0) * numberSpacing,
      opacity: i === 0 ? 1 : 0.3,
      scale: i === 0 ? 1.05 : 0.95,
      zIndex: i === 0 ? 100 : 5,
      x: "-50%",
      yPercent: -30,
    });
  });

  for (let i = 0; i < totalSlides; i++) {
    if (!headingEls.value[i]) continue;
    const st = ScrollTrigger.create({
      trigger: headingEls.value[i],
      start: `top+=${i * 200}px center`,
      end: `top+=${(i + 1) * 200}px center`,
      onEnter: () => showSlide(i),
      onEnterBack: () => showSlide(i),
    });
    scrollTriggers.push(st);
  }

  function animateGroup(els, index) {
    const ease = "none";
    els.forEach((el, i) => {
      if (i === index) {
        gsap.fromTo(el, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0, ease });
      } else if (i === index - 1) {
        gsap.to(el, { y: -100, opacity: 0, duration: 0, ease });
      } else if (i === index + 1) {
        gsap.to(el, { y: 100, opacity: 0, duration: 0, ease });
      } else {
        gsap.set(el, { y: 100, opacity: 0 });
      }
    });
  }

  function animateNumbersStack(activeIndex) {
    numberEls.value.forEach((el, i) => {
      const offset = (i - activeIndex) * numberSpacing;
      gsap.to(el, {
        y: i === activeIndex ? 0 : offset,
        opacity: i === activeIndex ? 1 : 0.3,
        scale: i === activeIndex ? 1.1 : 0.95,
        zIndex: i === activeIndex ? 100 : 5,
        duration: 0.2,
        ease: "none",
      });
    });
  }

  function showSlide(index) {
    animateGroup(headingEls.value, index);
    animateGroup(paragraphEls.value, index);
    animateNumbersStack(index);

    // Images
    imageEls.value.forEach((el, i) => {
      gsap.to(el, {
        opacity: i === index ? 1 : 0,
        duration: 0,
      });
    });
  }
});

onBeforeUnmount(() => {
  scrollTriggers.forEach((st) => st.kill());
  ScrollTrigger.getAll().forEach((t) => {
    if (headingEls.value.some((el) => t.vars?.trigger === el)) {
      t.kill();
    }
  });
});
</script>

<style scoped>
.counter-section {
  /* background: radial-gradient(46.17% 82.08% at 50% 50%, #01239B 0%, #000000 100%); */
  background-color: #f3efeb;
}

.tilted-card {
  transform: perspective(2000px) rotateX(20deg) rotateY(-4deg) rotateZ(2deg);
  transform-style: preserve-3d;
}
</style>
