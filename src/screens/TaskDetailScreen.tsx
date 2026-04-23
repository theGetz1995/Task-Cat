import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useTaskSessions } from '../hooks/useTaskSessions';
import { formatDuration } from '../utils/statistics';
import { CelebrationModal } from '../components/CelebrationModal';
import { COLORS } from '../utils/constants';

interface TaskDetailScreenProps {
  taskId: string;
  taskName: string;
  userId: string;
  onBack: () => void;
}

export function TaskDetailScreen({ taskId, taskName, userId, onBack }: TaskDetailScreenProps) {
  const { currentSession, stats, loading, error, startTask, endTask } = useTaskSessions(taskId, userId);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  // Update elapsed time every second
  useEffect(() => {
    if (!currentSession) {
      setElapsedMs(0);
      return;
    }

    const startTime = new Date(currentSession.start_time).getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      setElapsedMs(now - startTime);
    }, 100);

    return () => clearInterval(timer);
  }, [currentSession]);

  const handleStart = async () => {
    try {
      await startTask();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to start task');
    }
  };

  const handleEnd = async () => {
    if (!currentSession) return;

    try {
      await endTask(currentSession.id);
      setShowCelebration(true);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to end task');
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>‹ Back</Text>
        </TouchableOpacity>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>‹ Back</Text>
      </TouchableOpacity>

      <CelebrationModal
        visible={showCelebration}
        taskName={taskName}
        onClose={() => {
          setShowCelebration(false);
          onBack();
        }}
      />

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.taskName}>🐾 {taskName}</Text>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Timer Section */}
        <View style={styles.timerSection}>
          <View style={styles.timerDisplay}>
            <Text style={styles.timerText}>{formatDuration(elapsedMs)}</Text>
          </View>

          <View style={styles.timerButtons}>
            {!currentSession ? (
              <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                <Text style={styles.buttonText}>Start</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.endButton} onPress={handleEnd}>
                <Text style={styles.buttonText}>Stop</Text>
              </TouchableOpacity>
            )}
          </View>

          {currentSession && (
            <>
              <Text style={styles.statusText}>Task in progress...</Text>
              <Text style={styles.reminderText}>
                💡 Don't forget to tap Stop when you're done! 🛑
              </Text>
            </>
          )}
        </View>

        {/* Statistics Section */}
        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>Stats 📊</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Median</Text>
              <Text style={styles.statValue}>{formatDuration(stats.median)}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Min</Text>
              <Text style={styles.statValue}>{formatDuration(stats.min)}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Max</Text>
              <Text style={styles.statValue}>{formatDuration(stats.max)}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Sessions</Text>
              <Text style={styles.statValue}>{stats.count}</Text>
            </View>
          </View>
        </View>

        {/* Recent Sessions */}
        <View style={styles.sessionsSection}>
          <Text style={styles.sessionsTitle}>History 📋</Text>
          {stats.count === 0 ? (
            <Text style={styles.noSessionsText}>No completed sessions yet. Start a task to begin!</Text>
          ) : (
            <View style={styles.sessionsList}>
              {/* In a real app, you'd list individual sessions here */}
              <Text style={styles.sessionInfoText}>
                {stats.count} session{stats.count !== 1 ? 's' : ''} completed
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 50,
  },
  backButtonText: {
    fontSize: 20,
    color: COLORS.primary,
    fontWeight: '600',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  taskName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: COLORS.text,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b6b',
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
  },
  timerSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
  },
  timerDisplay: {
    marginBottom: 24,
    paddingVertical: 16,
  },
  timerText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: COLORS.primary,
    fontFamily: 'Courier New',
  },
  timerButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  startButton: {
    flex: 1,
    backgroundColor: COLORS.success,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  endButton: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    color: COLORS.accent,
    fontSize: 14,
    marginTop: 16,
    fontWeight: '600',
  },
  reminderText: {
    color: COLORS.secondary,
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  statsSection: {
    marginBottom: 24,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: COLORS.text,
  },
  statsGrid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 8,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  sessionsSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  sessionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: COLORS.text,
  },
  noSessionsText: {
    color: COLORS.textLight,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 16,
  },
  sessionsList: {
    gap: 8,
  },
  sessionInfoText: {
    color: COLORS.textLight,
    fontSize: 14,
    textAlign: 'center',
  },
});
