<template>
    <div class="bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-xl hover:shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer border border-gray-800 group"
        @click="navigateTo(`/tasks/${task.id}`)">
        <div class="flex items-start justify-between">
            <h3 class="text-lg font-semibold text-gray-200 flex-1">
                {{ task.title }}
            </h3>
            <span :class="[
                'px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5',
                statusClasses[color],
            ]">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
                </svg>
                {{ label }}
            </span>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Task } from '~/types';

interface Props {
    task: Task;
}

const props = defineProps<Props>();

const tasksStore = useTasksStore();

const color = computed(() => tasksStore.getStatusColor(props.task.status));
const label = computed(() => tasksStore.getStatusLabel(props.task.status));
const icon = computed(() => tasksStore.getStatusIcon(props.task.status));

const statusClasses: Record<string, string> = {
    green: 'bg-green-900 text-green-200',
    orange: 'bg-orange-900 text-orange-200',
    yellow: 'bg-yellow-900 text-yellow-200',
};
</script>
