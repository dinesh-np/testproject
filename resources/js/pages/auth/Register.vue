<script setup lang="ts">
import GuestLayout from '@/layout/GuestLayout.vue';
import InputError from '@/components/InputError.vue';
import { Form, Head, Link } from '@inertiajs/vue3';
import RegisteredUserController from '@/actions/App/Http/Controllers/Auth/RegisteredUserController';
import { login } from '@/routes/index.js';

// PrimeVue components
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
</script>

<template>
    <GuestLayout>
        <Head title="Register" />
        <div class="flex min-h-screen min-w-[100vw] items-center justify-center overflow-hidden bg-surface-50 dark:bg-surface-950">
            <div class="flex flex-col items-center justify-center">
                <div
                    style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)"
                >
                    <div class="w-full bg-surface-0 px-8 py-20 sm:px-20 dark:bg-surface-900" style="border-radius: 53px">
                        <div class="mb-8 text-center">
                            <div class="mb-4 text-3xl font-medium text-surface-900 dark:text-surface-0">Create an Account</div>
                            <span class="font-medium text-muted-color">Enter your details below to create your account</span>
                        </div>

                        <Form v-bind="RegisteredUserController.store.form()" v-slot="{ errors, processing }" :reset-on-success="['password', 'password_confirmation']" class="flex flex-col gap-6">

                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="name">Name</label>
                            <InputText id="name" name="name" placeholder="Full name" required autofocus class="mb-4 w-full md:w-[30rem]" v-model="RegisteredUserController.store.form().name"/>
                            <InputError :message="errors.name" />

                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="email">Email</label>
                            <InputText id="email" name="email" type="email" placeholder="email@example.com" required class="mb-4 w-full md:w-[30rem]" v-model="RegisteredUserController.store.form().email"/>
                            <InputError :message="errors.email" />

                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="password">Password</label>
                            <Password fluid id="password" name="password" placeholder="Password" :feedback="false" :toggleMask="true" class="mb-4 w-full" v-model="RegisteredUserController.store.form().password"/>
                            <InputError :message="errors.password" />


                            <label class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0" for="password_confirmation">Confirm Password</label>
                            <Password fluid id="password_confirmation" name="password_confirmation" placeholder="Confirm Password" :feedback="false" :toggleMask="true" class="mb-4 w-full" v-model="RegisteredUserController.store.form().password_confirmation"/>
                            <InputError :message="errors.password_confirmation" />

                            <Button type="submit" class="mt-2 w-full" :loading="processing" label="Create Account"/>
                        </Form>

                        <div class="mt-6 text-center text-sm text-muted-foreground">
                            Already have an account?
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
