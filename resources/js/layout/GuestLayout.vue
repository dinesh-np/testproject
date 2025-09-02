<script setup lang="ts">
</script>

<template>
    <div class="layout-wrapper">
        <slot/>
        <div class="layout-mask animate-fadein"></div>
    </div>
    <Toast />
</template>
