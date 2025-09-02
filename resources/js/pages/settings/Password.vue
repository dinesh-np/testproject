<script setup lang="ts">
import PasswordController from '@/actions/App/Http/Controllers/Settings/PasswordController';
import InputError from '@/components/InputError.vue';
import AppLayout from '@/layout/AppLayout.vue'; // your main app layout
import { Form, Head } from '@inertiajs/vue3';
import { edit } from '@/routes/password';
import { type BreadcrumbItem } from '@/types';

// PrimeVue components
import Password from 'primevue/password';
import Button from 'primevue/button';

const breadcrumbItems: BreadcrumbItem[] = [
    { title: 'Password settings', href: edit().url }
];

// Inertia form
const form = PasswordController.update.form();
</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbItems">
        <Head title="Password settings" />

            <div class="space-y-6">
                <p
                    title="Update password"
                    description="Ensure your account is using a long, random password to stay secure"
                >test</p>

                <Form
                    v-bind="form"
                    :options="{ preserveScroll: true }"
                    reset-on-success
                    :reset-on-error="['password', 'password_confirmation', 'current_password']"
                    v-slot="{ errors, processing, recentlySuccessful }"
                    class="space-y-6"
                >
                    <!-- Current password -->
                    <div class="grid gap-2">
                        <label for="current_password" class="block font-medium text-surface-900 dark:text-surface-0">
                            Current password
                        </label>
                        <Password
                            id="current_password"
                            name="current_password"
                            v-model="form.current_password"
                            placeholder="Current password"
                            :toggleMask="true"
                            :feedback="false"
                            class="mt-1 block w-full"
                            autocomplete="current-password"
                        />
                        <InputError :message="errors.current_password" />
                    </div>

                    <!-- New password -->
                    <div class="grid gap-2">
                        <label for="password" class="block font-medium text-surface-900 dark:text-surface-0">
                            New password
                        </label>
                        <Password
                            id="password"
                            name="password"
                            v-model="form.password"
                            placeholder="New password"
                            :toggleMask="true"
                            :feedback="false"
                            class="mt-1 block w-full"
                            autocomplete="new-password"
                        />
                        <InputError :message="errors.password" />
                    </div>

                    <!-- Confirm password -->
                    <div class="grid gap-2">
                        <label for="password_confirmation" class="block font-medium text-surface-900 dark:text-surface-0">
                            Confirm password
                        </label>
                        <Password
                            id="password_confirmation"
                            name="password_confirmation"
                            v-model="form.password_confirmation"
                            placeholder="Confirm password"
                            :toggleMask="true"
                            :feedback="false"
                            class="mt-1 block w-full"
                            autocomplete="new-password"
                        />
                        <InputError :message="errors.password_confirmation" />
                    </div>

                    <!-- Save button -->
                    <div class="flex items-center gap-4">
                        <Button type="submit" :loading="processing" label="Save password" />
                        <Transition
                            enter-active-class="transition ease-in-out"
                            enter-from-class="opacity-0"
                            leave-active-class="transition ease-in-out"
                            leave-to-class="opacity-0"
                        >
                            <p v-show="recentlySuccessful" class="text-sm text-neutral-600">Saved.</p>
                        </Transition>
                    </div>
                </Form>
            </div>
    </AppLayout>
</template>

<style scoped>
.pi-eye, .pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}
</style>
