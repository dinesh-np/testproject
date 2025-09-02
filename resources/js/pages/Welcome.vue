<script setup lang="ts">
import GuestLayout from '@/layout/GuestLayout.vue';
import Card from 'primevue/card';
import Button from 'primevue/button';
import { Link } from '@inertiajs/vue3';
import { login, register } from '@/routes';
</script>

<template>
    <GuestLayout>
        <div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <Card class="w-full max-w-md shadow-xl">
                <template #title>
                    <h1 class="text-center text-2xl font-semibold text-slate-800">Welcome to Our App</h1>
                </template>

                <template #content>
                    <p class="mb-6 text-center text-slate-600">Please login or register to continue.</p>
                </template>

                <template #footer>
                    <div class="flex justify-center gap-4">
                        <Link :href="login()">
                            <Button label="Login" class="!bg-blue-600 !text-white hover:!bg-blue-700" />
                        </Link>
                        <Link :href="register()">
                            <Button label="Register" class="!border !border-blue-600 !text-blue-600 hover:!bg-blue-50" />
                        </Link>
                    </div>
                </template>
            </Card>
        </div>
    </GuestLayout>
</template>

<style scoped>
/* Keep styling minimal since Tailwind handles layout */
</style>
