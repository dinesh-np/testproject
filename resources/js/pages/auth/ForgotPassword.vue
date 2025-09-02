<script setup lang="ts">
import GuestLayout from '@/layout/GuestLayout.vue';
import InputError from '@/components/InputError.vue';
import { Form, Head, Link } from '@inertiajs/vue3';
import PasswordResetLinkController from '@/actions/App/Http/Controllers/Auth/PasswordResetLinkController';
import { login } from '@/routes/index.js';

// PrimeVue components
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';

defineProps<{
    status?: string;
}>();

// Instantiate form once
const form = PasswordResetLinkController.store.form();
</script>

<template>
    <GuestLayout>
        <Head title="Forgot Password" />

        <div class="flex min-h-screen min-w-[100vw] items-center justify-center overflow-hidden bg-surface-50 dark:bg-surface-950">
            <div class="flex flex-col items-center justify-center">
                <div
                    style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)"
                >
                    <div class="w-full bg-surface-0 px-8 py-20 sm:px-20 dark:bg-surface-900" style="border-radius: 53px">
                        <div class="mb-8 text-center">
                            <div class="mb-4 text-3xl font-medium text-surface-900 dark:text-surface-0">Forgot Password</div>
                            <span class="font-medium text-muted-color">Enter your email to receive a password reset link</span>
                        </div>

                        <div v-if="status" class="mb-4 text-center text-sm font-medium text-green-600">
                            {{ status }}
                        </div>

                        <Form v-bind="form" v-slot="{ errors, processing }" class="flex flex-col gap-6">
                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="email">Email address</label>
                            <InputText
                                id="email"
                                name="email"
                                type="email"
                                placeholder="email@example.com"
                                required
                                autofocus
                                class="mb-4 w-full md:w-[30rem]"
                                v-model="form.email"
                            />
                            <InputError :message="errors.email" />

                            <Button
                                class="w-full mt-4"
                                type="submit"
                                label="Email password reset link"
                                :loading="processing"
                            />
                        </Form>

                        <div class="mt-6 text-center text-sm text-muted-foreground">
                            <span>Or, return to</span>
                            <Link :href="login()" class="ml-2 font-medium text-primary hover:underline">Log in</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </GuestLayout>
</template>

<style scoped>
.pi-eye, .pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}
</style>
