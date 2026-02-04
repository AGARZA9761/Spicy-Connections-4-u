import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { FLAVORS } from '@/constants/quiz';

export default function ResultScreen() {
  const { user } = useAuth();
  const router = useRouter();

  const flavorData = FLAVORS.find(f => f.name === user?.flavor) || FLAVORS[0];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>{flavorData.emoji}</Text>
        <Text style={styles.title}>You're {flavorData.name}!</Text>
        <Text style={styles.description}>{flavorData.description}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>What this means:</Text>
          <Text style={styles.infoText}>
            Your flavor represents your unique dating personality. We'll use this to help you find compatible matches who complement your style.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.buttonText}>Start Connecting</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emoji: {
    fontSize: 96,
    marginBottom: 24,
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FF4444',
    marginBottom: 16,
  },
  description: {
    fontSize: 18,
    color: '#CCC',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 32,
  },
  infoBox: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF4444',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#999',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#FF4444',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
