import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../src/hooks/useAuth';
import { useTasks } from '../src/hooks/useTasks';
import { AuthScreen } from '../src/screens/AuthScreen';
import { HomeScreen } from '../src/screens/HomeScreen';
import { TaskDetailScreen } from '../src/screens/TaskDetailScreen';

const Stack = createNativeStackNavigator();

interface TaskTypeData {
  id: string;
  name: string;
}

function AppContent() {
  const { user, loading: authLoading, error, login, register, logout } = useAuth();
  const { tasks } = useTasks(user?.id);
  const [selectedTask, setSelectedTask] = useState<TaskTypeData | null>(null);

  if (authLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        // @ts-ignore - cardStyle is valid but not in type definitions
        cardStyle: { backgroundColor: '#f5f5f5' },
      }}
    >
      {!user ? (
        <Stack.Screen
          name="Auth"
          // @ts-ignore - animationEnabled is valid but not in type definitions
          options={{ animationEnabled: false }}
        >
          {() => (
            <AuthScreen
              onLogin={login}
              onSignUp={register}
              error={error}
            />
          )}
        </Stack.Screen>
      ) : selectedTask ? (
        <Stack.Screen
          name="TaskDetail"
          // @ts-ignore - animationEnabled is valid but not in type definitions
          options={{ animationEnabled: true }}
        >
          {() => (
            <TaskDetailScreen
              taskId={selectedTask.id}
              taskName={selectedTask.name}
              userId={user.id}
              onBack={() => setSelectedTask(null)}
            />
          )}
        </Stack.Screen>
      ) : (
        <Stack.Screen
          name="Home"
          // @ts-ignore - animationEnabled is valid but not in type definitions
          options={{ animationEnabled: false }}
        >
          {() => (
            <HomeScreen
              userId={user.id}
              onSelectTask={(taskId: string) => {
                const task = tasks.find((t) => t.id === taskId);
                if (task) {
                  setSelectedTask({ id: taskId, name: task.name });
                }
              }}
              onLogout={logout}
            />
          )}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return <AppContent />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});
