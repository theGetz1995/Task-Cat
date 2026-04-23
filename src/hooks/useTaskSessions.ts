import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService';
import { TaskSession, TaskStats } from '../types';
import { calculateStats } from '../utils/statistics';

export function useTaskSessions(taskTypeId: string | undefined, userId: string | undefined) {
  const [sessions, setSessions] = useState<TaskSession[]>([]);
  const [currentSession, setCurrentSession] = useState<TaskSession | null>(null);
  const [stats, setStats] = useState<TaskStats>({ median: 0, min: 0, max: 0, count: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSessions = useCallback(async () => {
    if (!taskTypeId) return;

    try {
      setLoading(true);
      setError(null);
      const fetchedSessions = await taskService.getTaskSessions(taskTypeId);
      setSessions(fetchedSessions);

      // Calculate stats
      const durations = fetchedSessions
        .filter((s) => s.duration_ms !== undefined && s.duration_ms !== null)
        .map((s) => s.duration_ms as number);
      setStats(calculateStats(durations));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch sessions';
      setError(errorMessage);
      console.error('Error fetching sessions:', err);
    } finally {
      setLoading(false);
    }
  }, [taskTypeId]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const startTask = async () => {
    if (!taskTypeId || !userId) throw new Error('Missing required parameters');

    try {
      setError(null);
      const session = await taskService.startTask(userId, taskTypeId);
      setCurrentSession(session);
      return session;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to start task';
      setError(errorMessage);
      throw err;
    }
  };

  const endTask = async (sessionId: string) => {
    try {
      setError(null);
      const session = await taskService.endTask(sessionId);
      setCurrentSession(null);

      // Refresh sessions and stats
      await fetchSessions();
      return session;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to end task';
      setError(errorMessage);
      throw err;
    }
  };

  return {
    sessions,
    currentSession,
    stats,
    loading,
    error,
    startTask,
    endTask,
    refetch: fetchSessions,
  };
}
