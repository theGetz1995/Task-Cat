import { supabase } from './supabaseClient';
import { TaskType, TaskSession } from '../types';

export const taskService = {
  // Task Types
  async getTaskTypes(userId: string): Promise<TaskType[]> {
    const { data, error } = await supabase
      .from('task_types')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async createTaskType(
    userId: string,
    name: string,
    description?: string
  ): Promise<TaskType> {
    const { data, error } = await supabase
      .from('task_types')
      .insert([{ user_id: userId, name, description }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteTaskType(taskTypeId: string): Promise<void> {
    const { error } = await supabase
      .from('task_types')
      .delete()
      .eq('id', taskTypeId);

    if (error) throw error;
  },

  // Task Sessions
  async startTask(
    userId: string,
    taskTypeId: string
  ): Promise<TaskSession> {
    const { data, error } = await supabase
      .from('task_sessions')
      .insert([{ user_id: userId, task_type_id: taskTypeId, start_time: new Date().toISOString() }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async endTask(sessionId: string): Promise<TaskSession> {
    const endTime = new Date().toISOString();

    // First, get the session to calculate duration
    const { data: session, error: getError } = await supabase
      .from('task_sessions')
      .select('start_time')
      .eq('id', sessionId)
      .single();

    if (getError) throw getError;

    const duration_ms = new Date(endTime).getTime() - new Date(session.start_time).getTime();

    // Update the session with end time and duration
    const { data, error } = await supabase
      .from('task_sessions')
      .update({ end_time: endTime, duration_ms })
      .eq('id', sessionId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getTaskSessions(taskTypeId: string): Promise<TaskSession[]> {
    const { data, error } = await supabase
      .from('task_sessions')
      .select('*')
      .eq('task_type_id', taskTypeId)
      .not('duration_ms', 'is', null)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getCurrentSession(userId: string): Promise<TaskSession | null> {
    const { data, error } = await supabase
      .from('task_sessions')
      .select('*')
      .eq('user_id', userId)
      .is('end_time', null)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows found
    return data || null;
  },

  // Subscribe to real-time updates
  subscribeToTaskTypes(userId: string, callback: (tasks: TaskType[]) => void) {
    return supabase
      .from('task_types')
      .on('*', () => {
        this.getTaskTypes(userId).then(callback);
      })
      .subscribe();
  },
};
