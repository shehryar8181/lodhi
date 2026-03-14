<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import MenuIcon from "../icons/MenuIcon.vue";
import CloseIcon from "../icons/CloseIcon.vue";

const menuOpen = ref(false);
let menuTween;
const menuEl = ref(null);
const menuItemsEl = ref(null);

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;

  if (menuOpen.value) {
    menuTween.play();
  } else {
    menuTween.reverse();
  }
};

onMounted(() => {
  // Initial hidden state
  gsap.set(menuEl.value, {
    yPercent: -95,
    xPercent: -100,
    transformOrigin: "top left",
  });

  // Hide menu items initially
  gsap.set(menuItemsEl.value.children, {
    opacity: 0,
    y: 20,
  });

  // GSAP timeline
  menuTween = gsap.timeline({
    paused: true,
    defaults: { ease: "none", duration: 0.3 },
  });

  // Main menu animation
  menuTween.to(menuEl.value, {
    xPercent: 0,
    yPercent: 0,
    borderTopRightRadius: "0%",
    borderBottomRightRadius: "0%",
  });

  // Show menu items after main animation
  menuTween.to(
    menuItemsEl.value.children,
    {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.3,
      ease: "power2.out",
    },
    ">"
  );
});
</script>

<template>
  <!-- HEADER -->
  <header class="fixed top-0 left-0 z-[9999] w-full flex justify-between items-start">
    <!-- MENU BUTTON -->
    <button @click="toggleMenu"
      class="flex items-center gap-2 cursor-pointer theme_btn text-[12px] lg:text-[0.8vw] px-5 py-2 lg:py-[1vw] lg:px-[2vw] rounded-br-[15px] lg:rounded-br-[1vw] overflow-hidden">
      <Transition name="fade-slide" mode="out-in">
        <span :key="menuOpen" class="flex items-center gap-2">
          <component :is="menuOpen ? CloseIcon : MenuIcon" class="w-5 h-5" />
          <span>
            {{ menuOpen ? "Close" : "Menu" }}
          </span>
        </span>
      </Transition>
    </button>


    <!-- <RouterLink to="/" class="theme_btn py-[1vw] px-[2vw] cursor rounded-es-[50px] rounded-ee-[50px]">
      Shehryar Shahid
    </RouterLink> -->

    <RouterLink to="/">
      <img
        src="/src/assets/images/lodhi.png"
        class="w-15 lg:w-[8vw] rounded-b-2xl lg:rounded-b-[1vw] " alt="">
    </RouterLink>

    <RouterLink to="/contact"
      class="theme_btn cursor hidden lg:block text-[12px] lg:text-[0.8vw] px-5 py-2 lg:py-[1vw] lg:px-[2vw] rounded-bl-[15px] lg:rounded-bl-[1vw]">
      Contact Us
    </RouterLink>
  </header>

  <div ref="menuEl" class="menu-option">
    <ul ref="menuItemsEl" class="absolute bottom-80 lg:bottom-[21vw] right-[3vw] flex flex-col items-end">
      <li v-for="(item, index) in ['About', 'Services', 'Projects', 'Contact']" :key="index" class="overflow-hidden">
        <RouterLink :to="'/' + item.toLowerCase()"
          class="text-white nav-link link text-3xl lg:text-[4vw] h-[2.5rem] lg:h-[3.9vw] leading-none w-fit overflow-hidden">
          <span class="text-white text-3xl lg:text-[3vw]">{{ item }}</span>
          <span class="text-white text-3xl lg:text-[3vw] opacity-100!">{{ item }}</span>
        </RouterLink>
      </li>
    </ul>
  </div>
  <!-- <div class="bg-[#0000006a] menu-con fixed top-0 left-0 z-200 h-screen w-full">
  </div> -->
</template>

<style scoped>
.menu-option {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 140vh;
  background-color: #000;
  z-index: 200;
  clip-path: polygon(-5% 0%, 7% 0%, 100% 30%, 100% 100%);
  transform-origin: top left;
  border-top-right-radius: 50%;
  border-bottom-right-radius: 50%;
}

nav li {
  position: relative;
  overflow: hidden;
}

.nav-link {
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
}

.nav-link span {
  display: block;
  transition: transform 0.5s ease;
  opacity: .4;
}

.nav-link:hover span {
  transform: translateY(-100%);
}

@media (max-width: 992px) {
  .menu-option {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-color: var(--primary-color);
    z-index: 200;
    clip-path: polygon(-5% 0%, 7% 0%, 100% 30%, 100% 100%);
    transform-origin: top left;
    border-top-right-radius: 50%;
    border-bottom-right-radius: 50%;
  }
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
