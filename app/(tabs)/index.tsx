import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Calendar,
  Clock,
  TrendingUp,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ArrowRight,
} from 'lucide-react-native';
import { useUserProfile } from '@/contexts/UserProfileContext';
import Colors from '@/constants/colors';
import { SKILL_NAMES } from '@/constants/ielts';

export default function HomeScreen() {
  const { profile, getRecentPractice, getSkillStats } = useUserProfile();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const recentPractice = getRecentPractice(7);
  const totalMinutesThisWeek = recentPractice.reduce(
    (sum, r) => sum + r.duration,
    0
  );

  const skillIcons = {
    listening: Headphones,
    reading: BookOpen,
    writing: PenTool,
    speaking: Mic,
  };

  const getDaysUntilExam = () => {
    if (!profile.examDate) return null;
    const today = new Date();
    const exam = new Date(profile.examDate);
    const diff = Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const daysUntilExam = getDaysUntilExam();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>IELTS Prep</Text>
        </View>

        <View style={styles.targetCard}>
          <View style={styles.targetRow}>
            <View style={styles.targetItem}>
              <Text style={styles.targetLabel}>Target</Text>
              <Text style={styles.targetValue}>{profile.targetBand}</Text>
            </View>
            <View style={styles.targetDivider} />
            <View style={styles.targetItem}>
              <Text style={styles.targetLabel}>Current</Text>
              <Text style={styles.targetValue}>{profile.level}</Text>
            </View>
            {daysUntilExam !== null && (
              <>
                <View style={styles.targetDivider} />
                <View style={styles.targetItem}>
                  <Text style={styles.targetLabel}>Days</Text>
                  <Text style={styles.targetValue}>{daysUntilExam}</Text>
                </View>
              </>
            )}
          </View>
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Clock color={Colors.black} size={18} strokeWidth={1.5} />
              <Text style={styles.statValue}>{totalMinutesThisWeek}</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </View>
            <View style={styles.statCard}>
              <TrendingUp color={Colors.black} size={18} strokeWidth={1.5} />
              <Text style={styles.statValue}>{recentPractice.length}</Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
            <View style={styles.statCard}>
              <Calendar color={Colors.black} size={18} strokeWidth={1.5} />
              <Text style={styles.statValue}>
                {Math.round(totalMinutesThisWeek / 7)}
              </Text>
              <Text style={styles.statLabel}>Avg/Day</Text>
            </View>
          </View>
        </View>

        <View style={styles.skillsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/progress')}>
              <ArrowRight color={Colors.black} size={20} strokeWidth={1.5} />
            </TouchableOpacity>
          </View>
          <View style={styles.skillsList}>
            {(Object.keys(skillIcons) as (keyof typeof skillIcons)[]).map(
              (skill) => {
                const Icon = skillIcons[skill];
                const stats = getSkillStats(skill);
                const currentBand = profile.currentBands[skill];

                return (
                  <TouchableOpacity
                    key={skill}
                    style={styles.skillCard}
                    onPress={() => router.push('/(tabs)/practice')}
                  >
                    <View style={styles.skillLeft}>
                      <Icon color={Colors.black} size={20} strokeWidth={1.5} />
                      <View style={styles.skillInfo}>
                        <Text style={styles.skillName}>{SKILL_NAMES[skill]}</Text>
                        <Text style={styles.skillStats}>
                          {stats.count} · {currentBand}
                        </Text>
                      </View>
                    </View>
                    <ArrowRight color={Colors.gray[400]} size={18} strokeWidth={1.5} />
                  </TouchableOpacity>
                );
              }
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.push('/(tabs)/practice')}
        >
          <Text style={styles.ctaText}>Start Practice</Text>
          <ArrowRight color={Colors.white} size={20} strokeWidth={1.5} />
        </TouchableOpacity>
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
  greeting: {
    fontSize: 32,
    fontWeight: '400' as const,
    color: Colors.black,
    letterSpacing: -0.5,
  },
  targetCard: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    marginBottom: 48,
  },
  targetRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  targetItem: {
    alignItems: 'center',
    flex: 1,
  },
  targetLabel: {
    fontSize: 11,
    color: Colors.text.tertiary,
    marginBottom: 8,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
    fontWeight: '500' as const,
  },
  targetValue: {
    fontSize: 32,
    fontWeight: '300' as const,
    color: Colors.black,
    letterSpacing: -1,
  },
  targetDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
  statsSection: {
    paddingHorizontal: 24,
    marginBottom: 48,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.text.secondary,
    marginBottom: 20,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 1,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '300' as const,
    color: Colors.black,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.text.tertiary,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  skillsSection: {
    paddingHorizontal: 24,
    marginBottom: 48,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  skillsList: {
    gap: 1,
  },
  skillCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    padding: 20,
  },
  skillLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: Colors.black,
    marginBottom: 4,
  },
  skillStats: {
    fontSize: 12,
    color: Colors.text.tertiary,
    letterSpacing: 0.3,
  },
  ctaButton: {
    marginHorizontal: 24,
    backgroundColor: Colors.black,
    paddingVertical: 20,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: Colors.white,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
});
