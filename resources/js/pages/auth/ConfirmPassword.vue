<script setup lang="ts">
import GuestLayout from '@/layout/GuestLayout.vue';
import ConfirmablePasswordController from '@/actions/App/Http/Controllers/Auth/ConfirmablePasswordController';
import InputError from '@/components/InputError.vue';
import { Form, Head } from '@inertiajs/vue3';

// PrimeVue components
import Password from 'primevue/password';
import Button from 'primevue/button';

// Inertia form
const form = ConfirmablePasswordController.store.form();
</script>

<template>
    <GuestLayout>
        <Head title="Confirm Password" />

        <div class="flex min-h-screen min-w-[100vw] items-center justify-center overflow-hidden bg-surface-50 dark:bg-surface-950">
            <div class="flex flex-col items-center justify-center">
                <div class="w-full bg-surface-0 px-8 py-20 sm:px-20 dark:bg-surface-900" style="border-radius: 53px">
                    <div class="mb-8 text-center">
                        <div class="mb-4 text-3xl font-medium text-surface-900 dark:text-surface-0">
                            Confirm Your Password
                        </div>
                        <span class="font-medium text-muted-color">
              This is a secure area of the application. Please confirm your password before continuing.
            </span>
                    </div>

                    <Form v-bind="form" reset-on-success v-slot="{ errors, processing }" class="flex flex-col gap-6">
                        <!-- Password input -->
                        <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="password">Password</label>
                        <Password
                            id="password"
                            name="password"
                            v-model="form.password"
                            placeholder="Password"
                            :feedback="false"
                            :toggleMask="true"
                            fluid
                            class="mb-4 w-full md:w-[30rem]"
                            autocomplete="current-password"
                            autofocus
                        />
                        <InputError :message="errors.password" />

                        <!-- Submit button -->
                        <Button
                            type="submit"
                            :loading="processing"
                            label="Confirm Password"
                            class="w-full md:w-[30rem] mt-4"
                        />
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
