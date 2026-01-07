<template>
    <div class="flex flex-col items-center justify-center p-12 text-gray-400">
        <svg class="w-16 h-16 mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-lg font-medium">{{ message || 'No tasks found' }}</p>
    </div>
</template>

<script setup lang="ts">
interface Props {
    message?: string;
}

defineProps<Props>();
</script>
