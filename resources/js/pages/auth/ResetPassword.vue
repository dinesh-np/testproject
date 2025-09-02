<script setup lang="ts">
import GuestLayout from '@/layout/GuestLayout.vue';
import InputError from '@/components/InputError.vue';
import { Form, Head } from '@inertiajs/vue3';
import NewPasswordController from '@/actions/App/Http/Controllers/Auth/NewPasswordController';

// PrimeVue components
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';

const props = defineProps<{
    token: string;
    email: string;
}>();

// Instantiate Inertia form once
const form = NewPasswordController.store.form();
form.email = props.email; // prefill email
</script>

<template>
    <GuestLayout>
        <Head title="Reset Password" />

        <div class="flex min-h-screen min-w-[100vw] items-center justify-center overflow-hidden bg-surface-50 dark:bg-surface-950">
            <div class="flex flex-col items-center justify-center">
                <div
                    style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)"
                >
                    <div class="w-full bg-surface-0 px-8 py-20 sm:px-20 dark:bg-surface-900" style="border-radius: 53px">
                        <div class="mb-8 text-center">
                            <div class="mb-4 text-3xl font-medium text-surface-900 dark:text-surface-0">Reset Password</div>
                            <span class="font-medium text-muted-color">Please enter your new password below</span>
                        </div>

                        <Form
                            v-bind="form"
                            :transform="(data) => ({ ...data, token: props.token })"
                            :reset-on-success="['password', 'password_confirmation']"
                            v-slot="{ errors, processing }"
                            class="flex flex-col gap-6"
                        >
                            <!-- Email (readonly) -->
                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="email">Email</label>
                            <InputText
                                id="email"
                                type="email"
                                name="email"
                                v-model="form.email"
                                readonly
                                class="mb-4 w-full md:w-[30rem]"
                            />
                            <InputError :message="errors.email" />

                            <!-- Password -->
                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="password">Password</label>
                            <Password
                                id="password"
                                name="password"
                                v-model="form.password"
                                placeholder="Password"
                                :feedback="false"
                                :toggleMask="true"
                                fluid
                                class="mb-4"
                                autofocus
                            />
                            <InputError :message="errors.password" />

                            <!-- Password Confirmation -->
                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="password_confirmation">Confirm Password</label>
                            <Password
                                id="password_confirmation"
                                name="password_confirmation"
                                v-model="form.password_confirmation"
                                placeholder="Confirm Password"
                                :feedback="false"
                                :toggleMask="true"
                                fluid
                                class="mb-4"
                            />
                            <InputError :message="errors.password_confirmation" />

                            <!-- Submit -->
                            <Button
                                type="submit"
                                :loading="processing"
                                label="Reset Password"
                                class="mt-4 w-full"
                            />
                        </Form>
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
