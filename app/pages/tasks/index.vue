<template>
  <div class="bg-indigo-900 min-h-screen transition-colors duration-300">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <div class="mb-4">
        <h1 class="text-4xl font-bold text-gray-100">Tasks</h1>
      </div>

      <TaskFilter :model-value="tasksStore.currentFilter" @update:model-value="tasksStore.setFilter" />

      <LoadingSpinner v-if="tasksStore.loading" />

      <AlertMessage v-else-if="tasksStore.error" :message="tasksStore.error" type="error" />

      <div v-else>
        <div v-if="tasksStore.paginatedTasks.length === 0">
          <EmptyState :message="tasksStore.currentFilter === 'all'
            ? 'No tasks found'
            : `No ${tasksStore.getStatusLabel(tasksStore.currentFilter).toLowerCase()} tasks`
            " />
        </div>
        <div v-else class="space-y-4">
          <TaskCard v-for="task in tasksStore.paginatedTasks" :key="task.id" :task="task" />
          <div v-if="tasksStore.totalPages > 1" class="grid grid-cols-3 items-center pt-6 border-t border-indigo-800">
            <div class="justify-self-start">
              <button @click="tasksStore.page--" :disabled="tasksStore.page === 1"
                class="px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-indigo-800 text-indigo-200 hover:bg-indigo-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:bg-indigo-800 transform active:scale-95">
                Previous
              </button>
            </div>
            <span class="text-indigo-200 font-medium justify-self-center">
              Page {{ tasksStore.page }} of {{ tasksStore.totalPages }}
            </span>
            <div class="justify-self-end">
              <button @click="tasksStore.page++" :disabled="tasksStore.page === tasksStore.totalPages"
                class="px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-indigo-800 text-indigo-200 hover:bg-indigo-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:bg-indigo-800 transform active:scale-95">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Task } from '@/types';

const tasksStore = useTasksStore();

useHead(() => ({
  title: 'Tasks'
}))

const { data, error } = await useAsyncData('tasks', () => $fetch<Task[]>('/api/tasks'));

if (error.value) {
  tasksStore.error = error.value.message;
} else if (data.value) {
  tasksStore.tasks = data.value;
  tasksStore.error = null;
}
</script>
