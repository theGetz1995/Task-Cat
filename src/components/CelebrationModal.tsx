import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Modal,
  Image,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { COMPLETION_MESSAGES, COLORS } from '../utils/constants';

interface CelebrationModalProps {
  visible: boolean;
  taskName: string;
  onClose: () => void;
}

export function CelebrationModal({ visible, taskName, onClose }: CelebrationModalProps) {
  const [catImageUrl, setCatImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (visible) {
      setLoading(true);
      // Fetch random cat image from cataas.com
      const catUrl = 'https://cataas.com/cat?width=400&height=400';
      setCatImageUrl(catUrl);

      // Pick a random message
      const randomMessage = COMPLETION_MESSAGES[
        Math.floor(Math.random() * COMPLETION_MESSAGES.length)
      ];
      setMessage(randomMessage);

      setLoading(false);
    }
  }, [visible]);

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} />
          ) : (
            <>
              <Text style={styles.celebrationTitle}>You did it! 🎉</Text>

              {catImageUrl && (
                <Image
                  source={{ uri: catImageUrl }}
                  style={styles.catImage}
                  onLoad={() => setLoading(false)}
                />
              )}

              <View style={styles.messageContainer}>
                <Text style={styles.message}>{message}</Text>
              </View>

              <Text style={styles.taskCompletedText}>
                "{taskName}" is complete!
              </Text>

              <Text style={styles.reminderText}>
                💡 Remember: You can start another task whenever you're ready!
              </Text>

              <TouchableOpacity style={styles.button} onPress={onClose}>
                <Text style={styles.buttonText}>Back to Tasks</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    maxWidth: 350,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  celebrationTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  catImage: {
    width: 250,
    height: 250,
    borderRadius: 16,
    marginBottom: 20,
    backgroundColor: COLORS.background,
  },
  messageContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  message: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 24,
  },
  taskCompletedText: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  reminderText: {
    fontSize: 13,
    color: COLORS.secondary,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
