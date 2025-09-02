<script setup lang="ts">
</script>

<template>
    <div class="layout-wrapper">
        <div class="layout-main-container">
            <div class="layout-main">
                <slot/>
            </div>
        </div>
        <div class="layout-mask animate-fadein"></div>
    </div>
    <Toast />
</template>
