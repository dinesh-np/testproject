<script setup lang="ts">
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import { Form, Head, Link, usePage } from '@inertiajs/vue3';

import InputError from '@/components/InputError.vue';
import { type BreadcrumbItem } from '@/types';

// PrimeVue components
import Input from 'primevue/inputtext';
import Button from 'primevue/button';
import AppLayout from '@/layout/AppLayout.vue';

interface Props {
    mustVerifyEmail: boolean;
    status?: string;
}

defineProps<Props>();

const breadcrumbItems: BreadcrumbItem[] = [
    { title: 'Profile settings', href: edit().url }
];

const page = usePage();
const user = page.props.auth.user;

// Inertia form
const form = ProfileController.update.form();
</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbItems">
        <Head title="Profile settings" />

            <div class="flex flex-col space-y-6">
                <p title="Profile information" description="Update your name and email address" >sdf</p>

                <Form v-bind="form" class="space-y-6" v-slot="{ errors, processing, recentlySuccessful }">
                    <!-- Name -->
                    <div class="grid gap-2">
                        <label for="name" class="block font-medium text-surface-900 dark:text-surface-0">Name</label>
                        <Input
                            id="name"
                            v-model="form.name"
                            class="mt-1 block w-full"
                            placeholder="Full name"
                            required
                            autocomplete="name"
                        />
                        <InputError class="mt-2" :message="errors.name" />
                    </div>

                    <!-- Email -->
                    <div class="grid gap-2">
                        <label for="email" class="block font-medium text-surface-900 dark:text-surface-0">Email address</label>
                        <Input
                            id="email"
                            v-model="form.email"
                            type="email"
                            class="mt-1 block w-full"
                            placeholder="Email address"
                            required
                            autocomplete="username"
                        />
                        <InputError class="mt-2" :message="errors.email" />
                    </div>

                    <!-- Email verification notice -->
                    <div v-if="mustVerifyEmail && !user.email_verified_at">
                        <p class="-mt-4 text-sm text-muted-foreground">
                            Your email address is unverified.
                            <Link
                                :href="send()"
                                as="button"
                                class="text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                            >
                                Click here to resend the verification email.
                            </Link>
                        </p>

                        <div v-if="status === 'verification-link-sent'" class="mt-2 text-sm font-medium text-green-600">
                            A new verification link has been sent to your email address.
                        </div>
                    </div>

                    <!-- Save button -->
                    <div class="flex items-center gap-4">
                        <Button type="submit" :loading="processing" label="Save" />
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
</style>
