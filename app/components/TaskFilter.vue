<template>
    <div class="mb-6">
        <label class="block text-sm font-medium text-indigo-300 mb-2">
            Filter by status:
        </label>
        <div class="flex flex-wrap gap-2">
            <button v-for="status in filterOptions" :key="status.value" :class="[
                'px-4 py-2 rounded-lg font-medium transition-all duration-200 border transform flex items-center gap-2',
                modelValue === status.value
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/30 scale-105'
                    : 'bg-indigo-900 text-indigo-300 border-indigo-800 hover:bg-indigo-800 hover:text-indigo-200 hover:-translate-y-0.5 hover:shadow-md',
            ]" @click="$emit('update:modelValue', status.value)">
                <svg v-if="status.icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="status.icon" />
                </svg>
                {{ status.label }}
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { TaskStatus } from '@/types';

interface Props {
    modelValue: TaskStatus | 'all';
}

interface Emits {
    (e: 'update:modelValue', value: TaskStatus | 'all'): void;
}

defineProps<Props>();
defineEmits<Emits>();

const tasksStore = useTasksStore();

const filterOptions = computed(() => {
    const options = tasksStore.taskStatuses.map(status => ({
        value: status,
        label: tasksStore.getStatusLabel(status),
        icon: tasksStore.getStatusIcon(status),
    }));

    return [{ value: 'all' as const, label: 'All', icon: 'M4 6h16M4 12h16M4 18h16' }, ...options];
});
</script>
