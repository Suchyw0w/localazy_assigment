<template>
    <div class="bg-indigo-900 min-h-screen flex items-center justify-center">
        <div class="text-center">
            <h1 class="text-6xl font-bold text-indigo-200 mb-4">404</h1>
            <p class="text-xl text-indigo-200 mb-8">Task not found</p>
            <NuxtLink to="/tasks"
                class="inline-block px-6 py-3 bg-indigo-800 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                Back to Tasks
            </NuxtLink>
        </div>
    </div>
</template>
