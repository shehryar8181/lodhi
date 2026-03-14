<template>
  <section
    class="services-section relative z-50 -top-1 h-fit py-20 px-5 lg:h-screen w-full overflow-hidden flex items-center">
    <div class="flex items-center w-full lg:p-[3vw]">
      <!-- Left Column -->
      <div class="relative overflow-hidden hidden lg:block w-full">
        <div class="logo-marquee">
          <div class="logo-marquee--gradient"></div>
          <div class="logo-marquee--marquee">
            <div class="logo-marquee--marquee-group">
              <div v-for="i in 5" :key="i" class="logo-marquee--group">
                <h1 v-for="(text, index) in marqueeTexts" :key="index"
                  class="marquee-text text-black font-bold text-[4vw]">
                  {{ text }}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div class="flex flex-col justify-center w-full">
        <h2 class="lg:text-[3.5vw] leading-none font-bold mb-4 text-black">
          Our Premium Products <br> We Trust
        </h2>

        <hr class="my-3 border-white opacity-20">

        <p class="opacity-50 text-black">
          We source only authentic, high-quality products from trusted global suppliers to ensure safe, premium, and
          consistent quality in every shipment.
        </p>


        <div class="flex items-center justify-center mt-10 lg:-mb-50">
          <img src="../../assets/project-banners/earth.png" class="globe" width="80%" alt="Globe" loading="lazy"
            decoding="async" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const marqueeTexts = [
  "Salt",
  "Pink Salt",
  "Health & wellness Salt",
  "Animal Salt",
  "Bath Salt",
  "Black Salt",
  "Construction Tills & Bricks",
  "Iron Wrought Basket Lamp With Salt Chunks",
  "Natural & Crafted Shape Salt Lamps",
  "Natural & Crafted Shape Candle/tealight Holders",
  "Edible Pink Salt",
];

</script>

<style scoped>
.services-section {
  background: var(--grad-color);
}

.logo-marquee--marquee {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  user-select: none;
}

.logo-marquee--marquee-group {
  animation: scroll-left 40s linear infinite;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: auto;
}

@keyframes scroll-left {
  0% {
    transform: translateY(-40);
  }

  to {
    transform: translateY(40%);
  }
}

.globe {
  animation: spin 30s linear infinite;
  transform-origin: center;
  /* mix-blend-mode: difference; */
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
