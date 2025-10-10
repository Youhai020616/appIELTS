import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, useRouter } from 'expo-router';
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ArrowRight,
  BookMarked,
  Target,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { SKILL_NAMES, SKILL_DESCRIPTIONS, SkillType } from '@/constants/ielts';

const SKILL_CONFIGS = [
  {
    type: 'listening' as SkillType,
    icon: Headphones,
  },
  {
    type: 'reading' as SkillType,
    icon: BookOpen,
  },
  {
    type: 'writing' as SkillType,
    icon: PenTool,
  },
  {
    type: 'speaking' as SkillType,
    icon: Mic,
  },
];

export default function PracticeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Practice' }} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Practice</Text>
        </View>

        <View style={styles.skillsGrid}>
          {SKILL_CONFIGS.map((skill) => {
            const Icon = skill.icon;
            return (
              <TouchableOpacity
                key={skill.type}
                style={styles.skillCard}
                onPress={() => {
                  if (skill.type === 'reading') {
                    router.push('/reading' as any);
                  } else {
                    console.log(`Navigate to ${skill.type}`);
                  }
                }}
              >
                <View style={styles.skillHeader}>
                  <Icon color={Colors.black} size={24} strokeWidth={1.5} />
                  <Text style={styles.skillTitle}>{SKILL_NAMES[skill.type]}</Text>
                </View>
                <Text style={styles.skillDescription}>
                  {SKILL_DESCRIPTIONS[skill.type]}
                </Text>
                <View style={styles.skillFooter}>
                  <ArrowRight color={Colors.black} size={18} strokeWidth={1.5} />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => console.log('Vocabulary')}
          >
            <View style={styles.actionLeft}>
              <BookMarked color={Colors.black} size={20} strokeWidth={1.5} />
              <View style={styles.actionInfo}>
                <Text style={styles.actionTitle}>Vocabulary Builder</Text>
                <Text style={styles.actionSubtitle}>
                  Themed word lists
                </Text>
              </View>
            </View>
            <ArrowRight color={Colors.gray[400]} size={18} strokeWidth={1.5} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => console.log('Mock test')}
          >
            <View style={styles.actionLeft}>
              <Target color={Colors.black} size={20} strokeWidth={1.5} />
              <View style={styles.actionInfo}>
                <Text style={styles.actionTitle}>Full Mock Test</Text>
                <Text style={styles.actionSubtitle}>
                  Timed practice
                </Text>
              </View>
            </View>
            <ArrowRight color={Colors.gray[400]} size={18} strokeWidth={1.5} />
          </TouchableOpacity>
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
    paddingBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '400' as const,
    color: Colors.black,
    letterSpacing: -0.5,
  },
  skillsGrid: {
    paddingHorizontal: 24,
    gap: 1,
    marginBottom: 48,
  },
  skillCard: {
    backgroundColor: Colors.surface,
    padding: 24,
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  skillTitle: {
    fontSize: 18,
    fontWeight: '400' as const,
    color: Colors.black,
  },
  skillDescription: {
    fontSize: 13,
    color: Colors.text.tertiary,
    marginBottom: 16,
    lineHeight: 18,
  },
  skillFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  quickActions: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.text.secondary,
    marginBottom: 20,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    padding: 20,
    marginBottom: 1,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: Colors.black,
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.text.tertiary,
    lineHeight: 16,
  },
});
