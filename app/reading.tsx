import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Stack } from 'expo-router';
import { BookOpen, Clock, TrendingUp, Filter } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { READING_PASSAGES, READING_TOPICS } from '@/constants/readingPassages';

export default function ReadingScreen() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedPassage, setSelectedPassage] = useState<typeof READING_PASSAGES[0] | null>(null);

  const filteredPassages = READING_PASSAGES.filter((passage) => {
    if (selectedLevel && passage.level !== selectedLevel) return false;
    if (selectedTopic && passage.topic !== selectedTopic) return false;
    return true;
  });

  const levels = ['A2', 'B1', 'B2', 'C1'];

  if (selectedPassage) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: selectedPassage.title }} />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.passageContent}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedPassage(null)}
            >
              <Text style={styles.backButtonText}>← Back to Passages</Text>
            </TouchableOpacity>

            <View style={styles.passageDetailHeader}>
              <View style={styles.passageMeta}>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelBadgeText}>{selectedPassage.level}</Text>
                </View>
                <Text style={styles.passageTopic}>{selectedPassage.topic}</Text>
              </View>
              <Text style={styles.passageDetailTitle}>{selectedPassage.title}</Text>
            </View>

            <View style={styles.passageText}>
              {selectedPassage.passage.split('\n\n').filter((p: string) => p.trim()).map((paragraph: string, index: number) => (
                <Text key={index} style={styles.paragraph}>
                  {paragraph}
                </Text>
              ))}
            </View>

            <View style={styles.questionsSection}>
              <Text style={styles.questionsSectionTitle}>Questions</Text>
              {selectedPassage.questions.map((question, index) => (
                <View key={index} style={styles.questionCard}>
                  <Text style={styles.questionNumber}>Question {index + 1}</Text>
                  <Text style={styles.questionText}>{question.question}</Text>
                  {question.options && (
                    <View style={styles.optionsList}>
                      {question.options.map((option, optIndex) => (
                        <TouchableOpacity
                          key={optIndex}
                          style={styles.optionButton}
                        >
                          <Text style={styles.optionText}>{option}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Reading Practice' }} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Reading</Text>
          <Text style={styles.subtitle}>
            {filteredPassages.length} passage{filteredPassages.length !== 1 ? 's' : ''} available
          </Text>
        </View>

        <View style={styles.filtersSection}>
          <View style={styles.filterHeader}>
            <Filter color={Colors.text.secondary} size={16} strokeWidth={1.5} />
            <Text style={styles.filterTitle}>Filters</Text>
          </View>

          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Level</Text>
            <View style={styles.filterChips}>
              {levels.map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.filterChip,
                    selectedLevel === level && styles.filterChipActive,
                  ]}
                  onPress={() =>
                    setSelectedLevel(selectedLevel === level ? null : level)
                  }
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      selectedLevel === level && styles.filterChipTextActive,
                    ]}
                  >
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Topic</Text>
            <View style={styles.filterChips}>
              {READING_TOPICS.map((topic) => (
                <TouchableOpacity
                  key={topic}
                  style={[
                    styles.filterChip,
                    selectedTopic === topic && styles.filterChipActive,
                  ]}
                  onPress={() =>
                    setSelectedTopic(selectedTopic === topic ? null : topic)
                  }
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      selectedTopic === topic && styles.filterChipTextActive,
                    ]}
                  >
                    {topic}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.passagesSection}>
          <Text style={styles.sectionTitle}>Passages</Text>
          <View style={styles.passagesList}>
            {filteredPassages.map((passage) => (
              <TouchableOpacity
                key={passage.id}
                style={styles.passageCard}
                onPress={() => setSelectedPassage(passage)}
              >
                <View style={styles.passageHeader}>
                  <View style={styles.passageMeta}>
                    <View style={styles.levelBadge}>
                      <Text style={styles.levelBadgeText}>{passage.level}</Text>
                    </View>
                    <Text style={styles.passageTopic}>{passage.topic}</Text>
                  </View>
                </View>

                <Text style={styles.passageTitle}>{passage.title}</Text>

                <View style={styles.passageStats}>
                  <View style={styles.stat}>
                    <BookOpen
                      color={Colors.text.tertiary}
                      size={14}
                      strokeWidth={1.5}
                    />
                    <Text style={styles.statText}>{passage.wordCount} words</Text>
                  </View>
                  <View style={styles.stat}>
                    <Clock
                      color={Colors.text.tertiary}
                      size={14}
                      strokeWidth={1.5}
                    />
                    <Text style={styles.statText}>{passage.readingTime} min</Text>
                  </View>
                  <View style={styles.stat}>
                    <TrendingUp
                      color={Colors.text.tertiary}
                      size={14}
                      strokeWidth={1.5}
                    />
                    <Text style={styles.statText}>
                      {passage.questions.length} questions
                    </Text>
                  </View>
                </View>

                <View style={styles.passageFooter}>
                  <Text style={styles.startButton}>Start Practice</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 48,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '400' as const,
    color: Colors.black,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.text.tertiary,
  },
  filtersSection: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  filterTitle: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.text.secondary,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  filterGroup: {
    marginBottom: 20,
  },
  filterLabel: {
    fontSize: 13,
    color: Colors.text.secondary,
    marginBottom: 12,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  filterChipText: {
    fontSize: 13,
    color: Colors.text.primary,
  },
  filterChipTextActive: {
    color: Colors.white,
  },
  passagesSection: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.text.secondary,
    marginBottom: 20,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  passagesList: {
    gap: 1,
  },
  passageCard: {
    backgroundColor: Colors.surface,
    padding: 24,
    marginBottom: 1,
  },
  passageHeader: {
    marginBottom: 16,
  },
  passageMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.black,
  },
  levelBadgeText: {
    fontSize: 11,
    fontWeight: '500' as const,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  passageTopic: {
    fontSize: 12,
    color: Colors.text.tertiary,
  },
  passageTitle: {
    fontSize: 18,
    fontWeight: '400' as const,
    color: Colors.black,
    marginBottom: 16,
    lineHeight: 24,
  },
  passageStats: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 12,
    color: Colors.text.tertiary,
  },
  passageFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  startButton: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.black,
    letterSpacing: 0.5,
  },
  passageContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  backButton: {
    marginBottom: 24,
  },
  backButtonText: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  passageDetailHeader: {
    marginBottom: 32,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  passageDetailTitle: {
    fontSize: 24,
    fontWeight: '400' as const,
    color: Colors.black,
    marginTop: 16,
    lineHeight: 32,
  },
  passageText: {
    marginBottom: 48,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 28,
    color: Colors.text.primary,
    marginBottom: 20,
  },
  questionsSection: {
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  questionsSectionTitle: {
    fontSize: 18,
    fontWeight: '500' as const,
    color: Colors.black,
    marginBottom: 24,
  },
  questionCard: {
    marginBottom: 32,
    paddingBottom: 32,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  questionNumber: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: Colors.text.tertiary,
    marginBottom: 8,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  questionText: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.text.primary,
    marginBottom: 16,
  },
  optionsList: {
    gap: 8,
  },
  optionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  optionText: {
    fontSize: 14,
    color: Colors.text.primary,
  },
});
