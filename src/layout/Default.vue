<script setup>
import Navbar from '@/components/layout/Navbar.vue';
</script>

<template>
    <div class="min-h-screenbg-lightBackground dark:bg-darkBackground dark:text-white transition-colors duration-100">
        <Navbar/>
        <RouterView></RouterView>
    </div>
</template>