export interface TaskType {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface TaskSession {
  id: string;
  user_id: string;
  task_type_id: string;
  start_time: string;
  end_time?: string;
  duration_ms?: number;
  created_at: string;
}

export interface TaskStats {
  median: number;
  min: number;
  max: number;
  count: number;
}

export interface User {
  id: string;
  email: string;
}
