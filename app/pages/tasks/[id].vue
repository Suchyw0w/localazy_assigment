<template>
  <div class="bg-indigo-900 min-h-screen transition-colors duration-300">
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <NuxtLink to="/tasks"
        class="inline-flex items-center text-indigo-300 hover:text-indigo-100 mb-6 transition-colors">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Tasks
      </NuxtLink>
      <LoadingSpinner v-if="tasksStore.loading" />
      <AlertMessage v-if="tasksStore.saveSuccess" :message="'Task saved successfully!'" type="success" />
      <AlertMessage v-else-if="tasksStore.error" :message="tasksStore.error" type="error" />
      <div class="space-y-4">
        <div>
          <label for="title" class="block text-sm font-medium text-gray-300 mb-2">
            Task Title
          </label>
          <input id="title" v-model="editedTitle" type="text"
            class="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
            :disabled="tasksStore.saving" />
        </div>
        <div class="flex gap-4">
          <button @click="saveTask" :disabled="tasksStore.saving || !hasChanges" :class="[
            'px-6 py-2 rounded-lg font-medium transition-colors',
            tasksStore.saving || !hasChanges
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-700',
          ]">
            {{ tasksStore.saving ? 'Saving...' : 'Save Changes' }}
          </button>
          <button v-if="hasChanges" @click="resetForm" :disabled="tasksStore.saving"
            class="px-6 py-2 rounded-lg font-medium bg-gray-700 text-gray-200 hover:bg-gray-600 transition-colors disabled:opacity-50">
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import type { Task } from '@/types';

definePageMeta({
  middleware: ['validate-task-id'],
});

const tasksStore = useTasksStore();
const route = useRoute();

const id = computed(() => Number(route.params.id));

const { data, error } = await useAsyncData(`task-${id.value}`, () => $fetch<Task>(`/api/tasks/${id.value}`));

if (error.value) {
  if (error.value.statusCode === 404) {
    await navigateTo('/404');
  } else {
    tasksStore.error = error.value.message;
  }
} else if (data.value) {
  tasksStore.selectedTask = data.value;
  tasksStore.error = null;
}

useHead(() => ({
  title: tasksStore.selectedTask
    ? `Task ${tasksStore.selectedTask.title}`
    : 'Task'
}))

const editedTitle = ref('');
watchEffect(() => {
  if (tasksStore.selectedTask) {
    editedTitle.value = tasksStore.selectedTask.title;
  }
});

const hasChanges = computed(() => {
  return (
    tasksStore.selectedTask && editedTitle.value !== tasksStore.selectedTask.title
  );
});

function resetForm() {
  if (tasksStore.selectedTask) {
    editedTitle.value = tasksStore.selectedTask.title;
  }
  tasksStore.clearMessages();
}

async function saveTask() {
  if (!hasChanges.value) return;

  try {
    await tasksStore.updateTask(id.value, editedTitle.value);
  } catch (err) {
  }
}
</script>
