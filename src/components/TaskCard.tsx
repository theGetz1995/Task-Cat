import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTaskSessions } from '../hooks/useTaskSessions';
import { formatDuration } from '../utils/statistics';

interface TaskCardProps {
  id: string;
  name: string;
  description?: string;
  userId: string;
  onPress: (taskId: string) => void;
}

export function TaskCard({ id, name, description, userId, onPress }: TaskCardProps) {
  const { stats, loading } = useTaskSessions(id, userId);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(id)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.taskName}>{name}</Text>
          {description && (
            <Text style={styles.taskDescription}>{description}</Text>
          )}
        </View>
        <Text style={styles.arrow}>›</Text>
      </View>

      {loading ? (
        <View style={styles.statsLoading}>
          <ActivityIndicator size="small" color="#007AFF" />
        </View>
      ) : stats.count === 0 ? (
        <View style={styles.noStatsContainer}>
          <Text style={styles.noStatsText}>No completed sessions yet 🐾</Text>
        </View>
      ) : (
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Median</Text>
            <Text style={styles.statValue}>{formatDuration(stats.median)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Min</Text>
            <Text style={styles.statValue}>{formatDuration(stats.min)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Max</Text>
            <Text style={styles.statValue}>{formatDuration(stats.max)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Count</Text>
            <Text style={styles.statValue}>{stats.count}</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  taskName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
  },
  arrow: {
    fontSize: 24,
    color: '#007AFF',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statsLoading: {
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noStatsContainer: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  noStatsText: {
    fontSize: 12,
    color: '#bbb',
    textAlign: 'center',
  },
});
