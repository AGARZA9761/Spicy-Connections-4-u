import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { QUIZ_QUESTIONS, calculateFlavor, FLAVORS } from '@/constants/quiz';
import { Sparkles } from 'lucide-react-native';

export default function QuizScreen() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const { updateProfile } = useAuth();
  const router = useRouter();

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const flavor = calculateFlavor(newAnswers);
      updateProfile({ flavor });
      router.replace('/(onboarding)/result');
    }
  };

  const question = QUIZ_QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Sparkles size={48} color="#FF4444" />
          <Text style={styles.questionNumber}>
            Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
          </Text>
          <Text style={styles.question}>{question.question}</Text>
        </View>

        <View style={styles.options}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.option}
              onPress={() => handleAnswer(index)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#1A1A1A',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF4444',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  questionNumber: {
    fontSize: 14,
    color: '#999',
    marginTop: 24,
    marginBottom: 16,
  },
  question: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
    lineHeight: 36,
  },
  options: {
    gap: 16,
  },
  option: {
    backgroundColor: '#1A1A1A',
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  optionText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '500',
  },
});
