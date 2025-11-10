// Affinity Networks Trivia App — Expo React Native (TypeScript)
// One-file starter that supports loading external JSON trivia sets.
// -------------------------------------------------------------------
// How to use external JSON sets
// 1) Create files in your project, for example:
//    src/data/TSWN/whm.json   (Women’s History Month)
//    src/data/TSWN/bca.json   (Breast Cancer Awareness)
// 2) Follow the JSON schema at the bottom of this file.
// 3) The app will try to require() these files; if not found, it falls back
//    to built-in sample questions so the app always runs.
// -------------------------------------------------------------------

import * as React from 'react';
import { useMemo, useState } from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, Pressable, FlatList, StyleSheet, Alert, Platform } from 'react-native';

// ------------- Data Model ----------------------------------------------------

export type Choice = { id: string; text: string; correct?: boolean };
export type Question = {
  id: string;
  prompt: string;
  choices: Choice[];
  explanation?: string;
};

export type Topic = {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
};

export type Network = {
  id: 'VRAN' | 'TSWN' | 'GABLE' | 'PWD' | string;
  title: string;
  brandColor: string;
  topics: Topic[];
};

// ------------- External JSON loaders (safe fallbacks) ------------------------
// These try/catch blocks allow you to drop JSON files in without changing code.

let WHM: Topic | null = null; // Women’s History Month (TSWN)
let BCA: Topic | null = null; // Breast Cancer Awareness (TSWN)

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  WHM = require('./src/data/TSWN/whm.json');
} catch (e) {
  WHM = null; // not present yet; we’ll use inline sample
}

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  BCA = require('./src/data/TSWN/bca.json');
} catch (e) {
  BCA = null; // not present yet; we’ll use inline sample
}

// ------------- In-app sample data (used as fallback) -------------------------

const SAMPLE_TSWN_WHM: Topic = {
  id: 'whm',
  title: 'Women’s History Month',
  description: 'Trailblazers, innovators, leaders.',
  questions: [
    {
      id: 'whm-001',
      prompt: 'Who was the first woman to win a Nobel Prize?',
      choices: [
        { id: 'a', text: 'Rosalind Franklin' },
        { id: 'b', text: 'Marie Curie', correct: true },
        { id: 'c', text: 'Ada Lovelace' },
        { id: 'd', text: 'Dorothy Hodgkin' },
      ],
      explanation: 'Marie Curie won the Nobel Prize in Physics in 1903 and Chemistry in 1911.',
    },
  ],
};

const SAMPLE_TSWN_BCA: Topic = {
  id: 'bca',
  title: 'Breast Cancer Awareness',
  description: 'Awareness, screening, and support.',
  questions: [
    {
      id: 'bca-001',
      prompt: 'What is a common screening method for early detection of breast cancer?',
      choices: [
        { id: 'a', text: 'Mammogram', correct: true },
        { id: 'b', text: 'Electrocardiogram' },
        { id: 'c', text: 'X-ray of the spine' },
        { id: 'd', text: 'Blood pressure test' },
      ],
      explanation: 'Mammograms are the most common method for screening and early detection.',
    },
  ],
};

const DATA: Network[] = [
  // VRAN ----------------------------------------------------------------------
  {
    id: 'VRAN',
    title: 'Veterans & Reservists Affinity Network',
    brandColor: '#1F4F82',
    topics: [
      {
        id: 'veterans-day',
        title: 'Veterans Day',
        description: 'Service, sacrifice, and history.',
        questions: [
          {
            id: 'v1',
            prompt: 'In the U.S., Veterans Day is observed annually on what date?',
            choices: [
              { id: 'a', text: 'May 30' },
              { id: 'b', text: 'July 4' },
              { id: 'c', text: 'November 11', correct: true },
              { id: 'd', text: 'December 7' },
            ],
            explanation: 'Veterans Day is observed each year on November 11 to honor all who served.',
          },
        ],
      },
      {
        id: 'branch-birthdays',
        title: 'Branch Birthdays',
        description: 'Army, Navy, Air Force, Marines, Coast Guard, Space Force.',
        questions: [
          {
            id: 'v3',
            prompt: 'The U.S. Army traces its origins to which year?',
            choices: [
              { id: 'a', text: '1775', correct: true },
              { id: 'b', text: '1812' },
              { id: 'c', text: '1861' },
              { id: 'd', text: '1917' },
            ],
            explanation: 'The Continental Army was established in 1775.',
          },
        ],
      },
    ],
  },

  // TSWN ----------------------------------------------------------------------
  {
    id: 'TSWN',
    title: "Tabler Station Women's Network",
    brandColor: '#C2185B',
    topics: [
      // Women’s History Month — uses external JSON if present
      (WHM ?? SAMPLE_TSWN_WHM),
      // Breast Cancer Awareness — uses external JSON if present
      (BCA ?? SAMPLE_TSWN_BCA),
    ],
  },

  // GABLE ---------------------------------------------------------------------
  {
    id: 'GABLE',
    title: 'LGBTQIA+ Affinity Network (GABLE)',
    brandColor: '#5E35B1',
    topics: [
      {
        id: 'pride-basics',
        title: 'Pride Basics',
        description: 'History and inclusion.',
        questions: [
          {
            id: 'g1',
            prompt: 'The Stonewall uprising occurred in which city?',
            choices: [
              { id: 'a', text: 'San Francisco' },
              { id: 'b', text: 'New York City', correct: true },
              { id: 'c', text: 'Chicago' },
              { id: 'd', text: 'Los Angeles' },
            ],
            explanation: 'The Stonewall riots began in NYC in June 1969.',
          },
        ],
      },
    ],
  },

  // PWD -----------------------------------------------------------------------
  {
    id: 'PWD',
    title: 'People With Disabilities Network',
    brandColor: '#1565C0',
    topics: [
      {
        id: 'accessibility',
        title: 'Accessibility 101',
        description: 'Barriers, accommodations, and inclusion.',
        questions: [
          {
            id: 'p1',
            prompt: 'Which of the following can improve digital accessibility?',
            choices: [
              { id: 'a', text: 'Alt text for images', correct: true },
              { id: 'b', text: 'Tiny low-contrast fonts' },
              { id: 'c', text: 'Auto-playing audio with no controls' },
              { id: 'd', text: 'Text embedded in images only' },
            ],
            explanation: 'Clear alt text helps screen reader users and improves accessibility.',
          },
        ],
      },
    ],
  },
];

// ------------- Navigation Types ---------------------------------------------

type RootStackParamList = {
  AffinitySelect: undefined;
  TopicSelect: { networkId: string };
  Quiz: { networkId: string; topicId: string };
  Results: { score: number; total: number; networkId: string; topicId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ------------- Utility Hooks -------------------------------------------------

function useNetwork(networkId: string) {
  return useMemo(() => DATA.find(n => n.id === networkId), [networkId]);
}

function useTopic(networkId: string, topicId: string) {
  return useMemo(() => DATA.find(n => n.id === networkId)?.topics.find(t => t.id === topicId), [networkId, topicId]);
}

// ------------- UI Components -------------------------------------------------

function AppButton({ label, onPress, bg, accessibilityHint }: { label: string; onPress: () => void; bg?: string; accessibilityHint?: string }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [styles.button, { backgroundColor: bg || '#0D47A1', opacity: pressed ? 0.85 : 1 }]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text accessibilityRole="header" style={styles.h2}>{title}</Text>
      {children}
    </View>
  );
}

// ------------- Screens -------------------------------------------------------

function AffinitySelectScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AffinitySelect'>) {
  return (
    <SafeAreaView style={styles.container}>
      <Text accessibilityRole="header" style={styles.h1}>Choose an Affinity Network</Text>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingVertical: 12 }}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityHint={`Open ${item.title}`}
            onPress={() => navigation.navigate('TopicSelect', { networkId: item.id })}
            style={({ pressed }) => [styles.card, { borderColor: item.brandColor, opacity: pressed ? 0.9 : 1 }]}
          >
            <View style={[styles.badge, { backgroundColor: item.brandColor }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.topics.length} topic{item.topics.length === 1 ? '' : 's'}</Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

function TopicSelectScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'TopicSelect'>) {
  const { networkId } = route.params;
  const network = useNetwork(networkId);

  if (!network) return <SafeAreaView style={styles.container}><Text>Network not found.</Text></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      <Text accessibilityRole="header" style={styles.h1}>{network.title}</Text>
      <Section title="Pick a Trivia Set">
        <FlatList
          data={network.topics}
          keyExtractor={(t) => t.id}
          contentContainerStyle={{ gap: 12, paddingVertical: 12 }}
          renderItem={({ item }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityHint={`Start ${item.title}`}
              onPress={() => navigation.navigate('Quiz', { networkId, topicId: item.id })}
              style={({ pressed }) => [styles.card, { borderColor: network.brandColor, opacity: pressed ? 0.9 : 1 }]}
            >
              <View style={[styles.badge, { backgroundColor: network.brandColor }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {item.description ? <Text style={styles.cardSubtitle}>{item.description}</Text> : null}
                <Text style={[styles.meta]}>{item.questions.length} question{item.questions.length === 1 ? '' : 's'}</Text>
              </View>
            </Pressable>
          )}
        />
      </Section>
    </SafeAreaView>
  );
}

function QuizScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'Quiz'>) {
  const { networkId, topicId } = route.params;
  const network = useNetwork(networkId);
  const topic = useTopic(networkId, topicId);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);

  if (!network || !topic) return <SafeAreaView style={styles.container}><Text>Not found.</Text></SafeAreaView>;

  const q = topic.questions[index];

  function choose(choice: Choice) {
    if (locked) return;
    setSelected(choice.id);
    const isCorrect = !!choice.correct;
    if (isCorrect) setScore(s => s + 1);
    setLocked(true);
  }

  function next() {
    if (!locked) {
      Alert.alert('Choose an answer', 'Please select one option before continuing.');
      return;
    }
    const nextIndex = index + 1;
    if (nextIndex < topic.questions.length) {
      setIndex(nextIndex);
      setSelected(null);
      setLocked(false);
    } else {
      navigation.replace('Results', { score, total: topic.questions.length, networkId, topicId });
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>{topic.title}</Text>
      <Text style={styles.meta}>Question {index + 1} of {topic.questions.length}</Text>

      <View style={styles.qaBox}>
        <Text accessibilityRole="header" style={styles.prompt}>{q.prompt}</Text>
        <View style={{ gap: 10 }}>
          {q.choices.map((c) => {
            const picked = selected === c.id;
            const showCorrect = locked && c.correct;
            const bg = picked
              ? (c.correct ? '#2E7D32' : '#B71C1C')
              : showCorrect
              ? '#2E7D32'
              : '#0D47A1';
            return (
              <AppButton
                key={c.id}
                label={c.text}
                onPress={() => choose(c)}
                bg={bg}
                accessibilityHint={`Answer choice ${c.text}`}
              />
            );
          })}
        </View>
        {locked && q.explanation ? (
          <View style={styles.explBox}>
            <Text style={styles.explText}>{q.explanation}</Text>
          </View>
        ) : null}
      </View>

      <AppButton label={index + 1 < topic.questions.length ? 'Next' : 'See Results'} onPress={next} bg={network.brandColor} />
    </SafeAreaView>
  );
}

function ResultsScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'Results'>) {
  const { score, total, networkId, topicId } = route.params;
  const network = useNetwork(networkId);
  const topic = useTopic(networkId, topicId);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>Results</Text>
      <Text style={styles.scoreText}>{score} / {total}</Text>
      <Text style={styles.meta}>Great effort{score === total ? ' — perfect!' : '!'}{Platform.OS === 'ios' ? ' 🎉' : ''}</Text>
      <View style={{ height: 16 }} />
      <AppButton label="Play Again" onPress={() => navigation.replace('Quiz', { networkId, topicId })} bg={network?.brandColor} />
      <View style={{ height: 8 }} />
      <AppButton label="Choose Another Topic" onPress={() => navigation.navigate('TopicSelect', { networkId })} />
      <View style={{ height: 8 }} />
      <AppButton label="Back to Affinity Networks" onPress={() => navigation.popToTop()} />
    </SafeAreaView>
  );
}

// ------------- App & Theme ---------------------------------------------------

const baseTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0B1020',
    card: '#101935',
    text: '#F0F3FF',
    primary: '#0D47A1',
    border: '#2B3A67',
    notification: '#6C9FF6',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={baseTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="AffinitySelect" component={AffinitySelectScreen} />
        <Stack.Screen name="TopicSelect" component={TopicSelectScreen} />
        <Stack.Screen name="Quiz" component={QuizScreen} />
        <Stack.Screen name="Results" component={ResultsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ------------- Styles --------------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#0B1020',
    gap: 12,
  },
  h1: { fontSize: 24, fontWeight: '800', color: '#F0F3FF' },
  h2: { fontSize: 18, fontWeight: '700', color: '#E3E7FF' },
  meta: { fontSize: 14, color: '#C9D2FF' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 2,
    borderRadius: 16,
    backgroundColor: '#101935',
  },
  badge: { width: 14, height: 14, borderRadius: 20 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#F0F3FF' },
  cardSubtitle: { fontSize: 14, color: '#C9D2FF' },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#EAF2FF', fontSize: 16, fontWeight: '700' },
  qaBox: { gap: 12, paddingVertical: 8 },
  prompt: { fontSize: 18, fontWeight: '800', color: '#F0F3FF' },
  explBox: { marginTop: 8, padding: 12, backgroundColor: '#132347', borderRadius: 12 },
  explText: { color: '#D7E2FF' },
  scoreText: { fontSize: 40, fontWeight: '900', color: '#F0F3FF' },
});

// -------------------------------------------------------------------
// JSON schema for external topics (example files)
// -------------------------------------------------------------------
// File: src/data/TSWN/whm.json
// {
//   "id": "whm",
//   "title": "Women’s History Month",
//   "description": "Trailblazers, innovators, leaders.",
//   "questions": [
//     {
//       "id": "whm-001",
//       "prompt": "Who was the first woman to win a Nobel Prize?",
//       "choices": [
//         { "id": "a", "text": "Rosalind Franklin" },
//         { "id": "b", "text": "Marie Curie", "correct": true },
//         { "id": "c", "text": "Ada Lovelace" },
//         { "id": "d", "text": "Dorothy Hodgkin" }
//       ],
//       "explanation": "Marie Curie won the Nobel Prize in Physics in 1903 and Chemistry in 1911."
//     }
//   ]
// }
//
// File: src/data/TSWN/bca.json
// {
//   "id": "bca",
//   "title": "Breast Cancer Awareness",
//   "description": "Awareness, screening, and support.",
//   "questions": [
//     {
//       "id": "bca-001",
//       "prompt": "What is a common screening method for early detection of breast cancer?",
//       "choices": [
//         { "id": "a", "text": "Mammogram", "correct": true },
//         { "id": "b", "text": "Electrocardiogram" },
//         { "id": "c", "text": "X-ray of the spine" },
//         { "id": "d", "text": "Blood pressure test" }
//       ],
//       "explanation": "Mammograms are the most common method for screening and early detection."
//     }
//   ]
// }
