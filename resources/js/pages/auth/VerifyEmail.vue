<script setup lang="ts">
import GuestLayout from '@/layout/GuestLayout.vue';
import EmailVerificationNotificationController from '@/actions/App/Http/Controllers/Auth/EmailVerificationNotificationController';
import { Form, Head, Link } from '@inertiajs/vue3';
import { logout } from '@/routes/index.js';

// PrimeVue components
import Button from 'primevue/button';

const props = defineProps<{
    status?: string;
}>();

// Inertia form
const form = EmailVerificationNotificationController.store.form();
</script>

<template>
    <GuestLayout>
        <Head title="Email Verification" />
        <div class="flex min-h-screen min-w-[100vw] items-center justify-center overflow-hidden bg-surface-50 dark:bg-surface-950">
            <div class="flex flex-col items-center justify-center">
                <div
                    class="w-full bg-surface-0 px-8 py-20 sm:px-20 dark:bg-surface-900"
                    style="border-radius: 53px"
                >
                    <div class="mb-8 text-center">
                        <div class="mb-4 text-3xl font-medium text-surface-900 dark:text-surface-0">Verify Your Email</div>
                        <span class="font-medium text-muted-color">
              Please verify your email address by clicking on the link we just emailed to you.
            </span>
                    </div>

                    <div v-if="props.status === 'verification-link-sent'" class="mb-4 text-center text-sm font-medium text-green-600">
                        A new verification link has been sent to the email address you provided during registration.
                    </div>

                    <Form v-bind="form" v-slot="{ processing }" class="flex flex-col gap-6 items-center">
                        <!-- Resend verification button -->
                        <Button
                            type="submit"
                            :loading="processing"
                            label="Resend verification email"
                            class="w-full md:w-64"
                        />

                        <!-- Logout link -->
                        <Link :href="logout()" class="mt-4 text-sm text-primary hover:underline">
                            Log out
                        </Link>
                    </Form>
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
