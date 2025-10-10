import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { TrendingUp, Calendar, Award } from 'lucide-react-native';
import { useUserProfile } from '@/contexts/UserProfileContext';
import Colors from '@/constants/colors';
import { SKILL_NAMES, SkillType } from '@/constants/ielts';

export default function ProgressScreen() {
  const { profile, practiceRecords, getSkillStats } = useUserProfile();
  const insets = useSafeAreaInsets();

  const last30Days = practiceRecords.filter((record) => {
    const recordDate = new Date(record.date);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return recordDate >= thirtyDaysAgo;
  });

  const totalSessions = last30Days.length;
  const totalMinutes = last30Days.reduce((sum, r) => sum + r.duration, 0);

  const getBandProgress = (current: number, target: number) => {
    const progress = ((current - 4.0) / (target - 4.0)) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Progress' }} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <TrendingUp color={Colors.black} size={20} strokeWidth={1.5} />
            <Text style={styles.statValue}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
            <Text style={styles.statPeriod}>30 days</Text>
          </View>

          <View style={styles.statCard}>
            <Calendar color={Colors.black} size={20} strokeWidth={1.5} />
            <Text style={styles.statValue}>{Math.round(totalMinutes / 60)}h</Text>
            <Text style={styles.statLabel}>Study Time</Text>
            <Text style={styles.statPeriod}>30 days</Text>
          </View>
        </View>

        <View style={styles.targetSection}>
          <Text style={styles.sectionTitle}>Band Score</Text>
          <View style={styles.targetCard}>
            <View style={styles.targetRow}>
              <Text style={styles.targetLabel}>Current</Text>
              <Text style={styles.targetValue}>
                {(
                  (profile.currentBands.listening +
                    profile.currentBands.reading +
                    profile.currentBands.writing +
                    profile.currentBands.speaking) /
                  4
                ).toFixed(1)}
              </Text>
            </View>
            <View style={styles.targetDivider} />
            <View style={styles.targetRow}>
              <Text style={styles.targetLabel}>Target</Text>
              <Text style={styles.targetValue}>
                {profile.targetBand}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.skillsSection}>
          <Text style={styles.sectionTitle}>Skills</Text>
          {(Object.keys(profile.currentBands) as SkillType[]).map((skill) => {
            const currentBand = profile.currentBands[skill];
            const stats = getSkillStats(skill);
            const progress = getBandProgress(currentBand, profile.targetBand);

            return (
              <View key={skill} style={styles.skillProgressCard}>
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{SKILL_NAMES[skill]}</Text>
                  <Text style={styles.skillBand}>{currentBand}</Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <View style={styles.progressBarBg}>
                    <View
                      style={[
                        styles.progressBarFill,
                        { width: `${progress}%` },
                      ]}
                    />
                  </View>
                </View>
                <View style={styles.skillStats}>
                  <Text style={styles.skillStatText}>
                    {stats.count} sessions · {Math.round(stats.totalMinutes)} min
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {practiceRecords.length === 0 && (
          <View style={styles.emptyState}>
            <Award color={Colors.gray[400]} size={40} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>No practice yet</Text>
            <Text style={styles.emptySubtitle}>
              Start practicing
            </Text>
          </View>
        )}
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
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 1,
    marginBottom: 48,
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
    fontWeight: '500' as const,
    color: Colors.text.secondary,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  statPeriod: {
    fontSize: 10,
    color: Colors.text.tertiary,
  },
  targetSection: {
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
  targetCard: {
    backgroundColor: Colors.surface,
    padding: 24,
    flexDirection: 'row',
  },
  targetRow: {
    alignItems: 'center',
    flex: 1,
  },
  targetLabel: {
    fontSize: 11,
    color: Colors.text.tertiary,
    marginBottom: 8,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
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
  skillsSection: {
    paddingHorizontal: 24,
  },
  skillProgressCard: {
    backgroundColor: Colors.surface,
    padding: 20,
    marginBottom: 1,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  skillName: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: Colors.black,
  },
  skillBand: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: Colors.text.secondary,
  },
  progressBarContainer: {
    marginBottom: 12,
  },
  progressBarBg: {
    height: 2,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.black,
  },
  skillStats: {
    flexDirection: 'row',
  },
  skillStatText: {
    fontSize: 11,
    color: Colors.text.tertiary,
    letterSpacing: 0.3,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 24,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '400' as const,
    color: Colors.black,
  },
  emptySubtitle: {
    fontSize: 13,
    color: Colors.text.tertiary,
    textAlign: 'center',
  },
});
