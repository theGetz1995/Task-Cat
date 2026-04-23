import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService';
import { TaskType } from '../types';

export function useTasks(userId: string | undefined) {
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);
      const fetchedTasks = await taskService.getTaskTypes(userId);
      setTasks(fetchedTasks);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch tasks';
      setError(errorMessage);
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (name: string, description?: string) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      setError(null);
      const newTask = await taskService.createTaskType(userId, name, description);
      setTasks((prev) => [newTask, ...prev]);
      return newTask;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create task';
      setError(errorMessage);
      throw err;
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      setError(null);
      await taskService.deleteTaskType(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete task';
      setError(errorMessage);
      throw err;
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    deleteTask,
    refetch: fetchTasks,
  };
}
