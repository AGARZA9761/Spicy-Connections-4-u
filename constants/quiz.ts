import { QuizQuestion } from '@/types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: '1',
    question: 'What\'s your ideal Friday night?',
    options: [
      'Dancing at a club',
      'Cozy dinner at home',
      'Adventure outdoors',
      'Art gallery or museum',
    ],
  },
  {
    id: '2',
    question: 'How do you handle conflict?',
    options: [
      'Talk it out immediately',
      'Take time to think',
      'Joke it away',
      'Avoid it if possible',
    ],
  },
  {
    id: '3',
    question: 'What\'s your love language?',
    options: [
      'Physical touch',
      'Words of affirmation',
      'Quality time',
      'Acts of service',
    ],
  },
  {
    id: '4',
    question: 'Pick a vacation destination:',
    options: [
      'Beach paradise',
      'Mountain retreat',
      'Busy city',
      'Countryside escape',
    ],
  },
  {
    id: '5',
    question: 'What attracts you most?',
    options: [
      'Sense of humor',
      'Intelligence',
      'Kindness',
      'Confidence',
    ],
  },
];

export const FLAVORS = [
  { name: 'Fiery', emoji: '🔥', description: 'Bold, passionate, and full of energy' },
  { name: 'Sweet', emoji: '🍯', description: 'Warm, caring, and nurturing' },
  { name: 'Zesty', emoji: '⚡', description: 'Adventurous, spontaneous, and exciting' },
  { name: 'Savory', emoji: '🌟', description: 'Deep, thoughtful, and authentic' },
];

export function calculateFlavor(answers: number[]): string {
  const sum = answers.reduce((a, b) => a + b, 0);
  const index = sum % FLAVORS.length;
  return FLAVORS[index].name;
}
