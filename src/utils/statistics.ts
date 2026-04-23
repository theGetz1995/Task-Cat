import { TaskStats } from '../types';

/**
 * Calculate statistics (median, min, max) from an array of durations in milliseconds
 */
export function calculateStats(durations: number[]): TaskStats {
  if (durations.length === 0) {
    return { median: 0, min: 0, max: 0, count: 0 };
  }

  const sorted = [...durations].sort((a, b) => a - b);
  const count = sorted.length;

  // Calculate median
  let median: number;
  if (count % 2 === 0) {
    median = (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
  } else {
    median = sorted[Math.floor(count / 2)];
  }

  return {
    median: Math.round(median),
    min: sorted[0],
    max: sorted[count - 1],
    count,
  };
}

/**
 * Convert milliseconds to a human-readable format (MM:SS or HH:MM:SS)
 */
export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;
}
