<template>
  <div>
    <section class="h-screen w-full hidden lg:block relative overflow-hidden">
      <div class="quote h-full w-1/2 relative z-10">
        <div class="quote-show absolute inset-0 z-10 flex flex-col items-center justify-center">
          <h4 class="mt-[2vw] text-[1.3vw] absolute top-[1vw] text-nowrap ">
            Your spotlight’s waiting.
          </h4>
          <div class="text-center mt-6 px-4">
            <h1 class="text-[2.5vw] font-bold mb-4 text-nowrap">
              Have an <br />
              event in mind?
            </h1>
            <p class="max-w-[400px] text-[1vw] mx-auto mb-6 text-nowrap">
              Let’s get you accurate numbers, strategic ideas, and <br />
              let’s co-create your event today.
            </p>
            <button class="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-neutral-800 transition">
              GET A CUSTOM QUOTE →
            </button>
          </div>
        </div>

        <!-- Center trigger text -->
        <h1
          class="flex items-center justify-center absolute -z-10 text-[6vw] text-underline text-[#e0ff98] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-bold pointer-events-none">
          Quote
        </h1>
      </div>

      <div class="quote h-full w-1/2 relative z-10">
        <div class="quote-show absolute inset-0 z-10 flex flex-col items-center justify-center">
          <h4 class="mt-[2vw] text-[1.3vw] absolute top-[1vw] text-nowrap">
            Your spotlight’s waiting.
          </h4>
          <div class="text-center mt-6 px-4">
            <h1 class="text-4xl font-bold mb-4 text-nowrap">
              Have an <br />
              event in mind?
            </h1>
            <p class="max-w-[400px] mx-auto mb-6 text-nowrap">
              Let’s get you accurate numbers, strategic ideas, and <br />
              let’s co-create your event today.
            </p>
            <button class="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-neutral-800 transition">
              GET A CUSTOM QUOTE →
            </button>
          </div>
        </div>

        <!-- Center trigger text -->
        <h1
          class="flex items-center justify-center absolute -z-10 text-[6vw] text-underline text-[#e0ff98] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-bold pointer-events-none">
          Contact
        </h1>
      </div>
    </section>

    <section
      class="bg-[#1e1e1e] footer-section overflow-hidden relative h-[80vh] lg:h-screen w-full px-5 py-10 lg:p-[3vw]">
      <div class="flex flex-col lg:flex-row gap-10 items-start justify-between  ">
        <div>
          <h2>Step Into Global Excellence</h2>
          <small class="text-[13px]!">
            Experience premium salts and tailored solutions designed for international trade and lasting impact.
          </small>

          <!-- <small class="text-[13px]!">+34 933 028 640 </small> -->
        </div>

        <div>
          <h6 class="text-[14px] lg:text-[1vw]">EXPLORE</h6>
          <ul>
            <li class="text-[26px] lg:text-[3vw]">Home</li>
            <li class="text-[26px] lg:text-[3vw]">Work</li>
            <li class="text-[26px] lg:text-[3vw]">Services</li>
            <li class="text-[26px] lg:text-[3vw]">Contact</li>
          </ul>
        </div>

        <div>
          <h6 class="text-[14px] lg:text-[1vw]">CONNECT</h6>
          <ul>
            <li class="text-[26px] lg:text-[3vw]">LinkedIn</li>
            <li class="text-[26px] lg:text-[3vw]">Instagram</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup></script>

<style scoped>
section:nth-child(1) {
  background-image: url("../../assets/images/shipbg.jpg");
  background-size: 100%;
  background-position: 100% 100%;
  position: relative;
  color: #000 !important
}

section:nth-child(1)::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background-color: #00000050;
  pointer-events: none;
}

.quote {
  position: relative;
  overflow: hidden;
  display: inline-block;
  /* or block, depending on layout */
}

.quote-show {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  height: 100%;
  width: 0;
  background: var(--grad-color);
  /* background: linear-gradient(298.54deg, #012297 -18.09%, #000000 69.26%); */
  clip-path: polygon(38% 0, 62% 0, 100% 100%, 0% 100%);
  transition: width 0.4s ease-in-out;
  z-index: 0;
}

.quote-text {
  position: relative;
  z-index: 1;
  text-align: center;
  white-space: nowrap;
}

.quote:hover .quote-show {
  width: 100%;
}

small {
  font-size: 0.8vw;
}

.footer-section {
  /* background: radial-gradient(46.17% 82.08% at 50% 50%, #01239B 0%, #000000 100%); */
  /* background: linear-gradient(135deg,
      #FAF7F4 0%,
      #E6D3C1 50%,
      #C4B6A6 100%); */
  background: var(--grad-color);
  color: #000 !important
}

.footer-section::after {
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

/* keyframes for gradient movement */
@keyframes gradientSlide {
  0% {
    background-position: 0% 50%;
  }

  100% {
    background-position: 100% 50%;
  }
}
</style>
