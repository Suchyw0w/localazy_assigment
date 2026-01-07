import type { Task, TaskStatus } from '@/types';

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([]);
  const selectedTask = ref<Task | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const saving = ref(false);
  const saveError = ref<string | null>(null);
  const saveSuccess = ref(false);

  const page = ref(1);
  const tasksPerPage = ref(5);
  const currentFilter = ref<TaskStatus | 'all'>('all');

  const taskStatuses: TaskStatus[] = ['todo', 'in-progress', 'done'];

  const setFilter = (status: TaskStatus | 'all') => {
    currentFilter.value = status;
    page.value = 1;
  };

  const visibleTasks = computed(() => {
    let filtered = tasks.value;
    if (currentFilter.value !== 'all') {
      filtered = tasks.value.filter(t => t.status === currentFilter.value);
    }
    return filtered;
  });

  const paginatedTasks = computed(() => {
    const start = (page.value - 1) * tasksPerPage.value;
    const end = start + tasksPerPage.value;
    return visibleTasks.value.slice(start, end);
  });

  const totalPages = computed(() => Math.ceil(visibleTasks.value.length / tasksPerPage.value));

  const getStatusColor = (status: TaskStatus): string => {
    switch (status) {
      case 'done':
        return 'green';
      case 'in-progress':
        return 'orange';
      case 'todo':
        return 'yellow';
    }
  };

  const getStatusLabel = (status: TaskStatus): string => {
    switch (status) {
      case 'in-progress':
        return 'In Progress';
      case 'todo':
        return 'Todo';
      case 'done':
        return 'Done';
    }
  };

  const getStatusIcon = (status: TaskStatus): string => {
    switch (status) {
      case 'done':
        // Checkmark
        return 'M5 13l4 4L19 7';
      case 'in-progress':
        // Clock/Spinner-like
        return 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z';
      case 'todo':
        // Clipboard/Circle
        return 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2';
    }
  };

  async function fetchTasks() {
    loading.value = true;
    error.value = null;

    try {
      const data = await $fetch<Task[]>('/api/tasks');
      tasks.value = data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch tasks';
    } finally {
      loading.value = false;
    }
  }

  async function fetchTaskById(id: number) {
    loading.value = true;
    error.value = null;
    selectedTask.value = null;

    try {
      const data = await $fetch<Task>(`/api/tasks/${id}`);
      selectedTask.value = data;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch task';
      if (err.statusCode === 404) {
        throw err;
      }
    } finally {
      loading.value = false;
    }
  }

  async function updateTask(id: number, title: string) {
    saving.value = true;
    saveError.value = null;
    saveSuccess.value = false;

    try {
      const updated = await $fetch<Task>(`/api/tasks/${id}`, {
        method: 'PUT',
        body: { title },
      });

      const index = tasks.value.findIndex((t) => t.id === id);
      console.log(index);
      if (index !== -1) {
        tasks.value[index] = updated;
      }

      if (selectedTask.value?.id === id) {
        selectedTask.value = updated;
      }

      saveSuccess.value = true;

      setTimeout(() => {
        saveSuccess.value = false;
      }, 3000);

      return updated;
    } catch (err: any) {
      saveError.value = err.message || 'Failed to save task';
      throw err;
    } finally {
      saving.value = false;
    }
  }

  function clearMessages() {
    saveError.value = null;
    saveSuccess.value = false;
  }

  return {
    tasks,
    selectedTask,
    loading,
    error,
    saving,
    saveError,
    saveSuccess,
    page,
    tasksPerPage,
    currentFilter,
    taskStatuses,
    visibleTasks,
    paginatedTasks,
    totalPages,
    getStatusColor,
    getStatusLabel,
    getStatusIcon,
    setFilter,
    fetchTasks,
    fetchTaskById,
    updateTask,
    clearMessages,
  };
});