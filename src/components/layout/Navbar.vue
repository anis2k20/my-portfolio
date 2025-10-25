<script setup>
import { ref } from 'vue';

const isDarkMode = ref(false)

function toggleDarkMode(){
    isDarkMode.value = !isDarkMode.value
}
</script>
<template>
        <nav
         class="bg-lightForeground z-50 shadow-2xl dark:bg-darkForeground dark:text-white py-1 fixed w-full flex items-center justify-between font-poppins px-6  lg:px-8  dark:shadow-dark-shadow shadow-light-shadow">
        <div class="flex items-center gap-4  ">
            <h1 class="py-1 pt-3 leading-[2rem] text-5xl text-[#212121] dark:text-white font-medium font-sunshine">Anis Hasan</h1>
        </div>

        <ul class="hidden lg:flex font-mulish font-medium items-center gap-6">
            <li><a href="#home" class="hover:text-primary duration-200">Home</a></li>
            <li><a href="#about-me" class="hover:text-primary duration-200">About Me</a></li>
            <li><a href="#project" class="hover:text-primary duration-200">Projects</a></li>
            <li><a href="#contact" class="hover:text-primary duration-200">Contact</a></li>
            <li>
                <div class="border flex items-center justify-center p-1 rounded-full">
                    <button @click="toggleDarkMode(); isDark = !isDark" type="button" class="font-medium text-dark rounded-full hover:bg-gray-200 focus:outline-none focus:bg-gray-200 dark:text-white dark:hover:bg-darkBackground dark:focus:bg-darkBackground" data-hs-theme-click-value="dark">
                  <span v-show="!isDarkMode" class="group inline-flex shrink-0 justify-center items-center size-9">
                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                    </svg>
                  </span>
                    </button>
                    <button @click="toggleDarkMode" type="button" class="font-medium text-gray-800 rounded-full hover:bg-gray-200 focus:outline-none focus:bg-gray-200 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800" data-hs-theme-click-value="light">
                  <span v-show="isDarkMode" class="group inline-flex shrink-0 justify-center items-center size-9">
                    <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="4"></circle>
                      <path d="M12 2v2"></path>
                      <path d="M12 20v2"></path>
                      <path d="m4.93 4.93 1.41 1.41"></path>
                      <path d="m17.66 17.66 1.41 1.41"></path>
                      <path d="M2 12h2"></path>
                      <path d="M20 12h2"></path>
                      <path d="m6.34 17.66-1.41 1.41"></path>
                      <path d="m19.07 4.93-1.41 1.41"></path>
                    </svg>
                  </span>
                    </button>
                </div>
            </li>
        </ul>

        <button x-cloak class="lg:hidden" @click="isOpenMobileNav = true">
            <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 16 16">
                <path fill="currentColor" d="M16 5H0V4h16zm0 8H0v-1h16zm0-4.008H0V8h16z"/>
            </svg>
        </button>
    </nav>
</template>