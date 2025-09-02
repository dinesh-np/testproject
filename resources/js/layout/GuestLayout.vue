<script setup lang="ts">
import FloatingConfigurator from '@/components/FloatingConfigurator.vue';
</script>

<template>
    <FloatingConfigurator />
    <slot/>
    <div class="layout-mask animate-fadein"></div>
    <Toast />
</template>
