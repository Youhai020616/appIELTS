import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import { TrendingUp, Calendar, Award } from "lucide-react-native";
import { useUserProfile } from "@/contexts/UserProfileContext";
import Colors from "@/constants/colors";
import GlassCard from "@/components/GlassCard";
import { SKILL_NAMES, SkillType } from "@/constants/ielts";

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
      <Stack.Screen
        options={{
          title: "Progress",
          headerTransparent: true,
          headerBlurEffect: "light",
        }}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 60 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
          <Text style={styles.subtitle}>Track your improvement</Text>
        </View>

        <View style={styles.statsGrid}>
          <GlassCard style={styles.statCard} intensity={25} borderRadius={20}>
            <View style={styles.statIconContainer}>
              <TrendingUp color={Colors.black} size={20} strokeWidth={1.5} />
            </View>
            <Text style={styles.statValue}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
            <Text style={styles.statPeriod}>Last 30 days</Text>
          </GlassCard>

          <GlassCard style={styles.statCard} intensity={25} borderRadius={20}>
            <View style={styles.statIconContainer}>
              <Calendar color={Colors.black} size={20} strokeWidth={1.5} />
            </View>
            <Text style={styles.statValue}>
              {Math.round(totalMinutes / 60)}h
            </Text>
            <Text style={styles.statLabel}>Study Time</Text>
            <Text style={styles.statPeriod}>Last 30 days</Text>
          </GlassCard>
        </View>

        <View style={styles.targetSection}>
          <Text style={styles.sectionTitle}>Band Score</Text>
          <GlassCard style={styles.targetCard} intensity={30} borderRadius={24}>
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
              <Text style={styles.targetValue}>{profile.targetBand}</Text>
            </View>
          </GlassCard>
        </View>

        <View style={styles.skillsSection}>
          <Text style={styles.sectionTitle}>Skills Breakdown</Text>
          <View style={styles.skillsList}>
            {(Object.keys(profile.currentBands) as SkillType[]).map((skill) => {
              const currentBand = profile.currentBands[skill];
              const stats = getSkillStats(skill);
              const progress = getBandProgress(currentBand, profile.targetBand);

              return (
                <GlassCard
                  key={skill}
                  style={styles.skillProgressCard}
                  intensity={25}
                  borderRadius={20}
                >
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
                      {stats.count} sessions · {Math.round(stats.totalMinutes)}{" "}
                      min
                    </Text>
                  </View>
                </GlassCard>
              );
            })}
          </View>
        </View>

        {practiceRecords.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Award color={Colors.gray[400]} size={40} strokeWidth={1.5} />
            </View>
            <Text style={styles.emptyTitle}>No practice yet</Text>
            <Text style={styles.emptySubtitle}>
              Start practicing to track your progress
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
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 48,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  title: {
    fontSize: 36,
    fontWeight: "600" as const,
    color: Colors.black,
    letterSpacing: -1,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    letterSpacing: 0.3,
  },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.gray[100],
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: Colors.black,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500" as const,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  statPeriod: {
    fontSize: 10,
    color: Colors.text.tertiary,
  },
  targetSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: Colors.black,
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  targetCard: {
    flexDirection: "row",
    paddingVertical: 24,
  },
  targetRow: {
    alignItems: "center",
    flex: 1,
  },
  targetLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 8,
    fontWeight: "500" as const,
  },
  targetValue: {
    fontSize: 32,
    fontWeight: "700" as const,
    color: Colors.black,
    letterSpacing: -1,
  },
  targetDivider: {
    width: 1,
    backgroundColor: Colors.glass.border,
    marginHorizontal: 16,
  },
  skillsSection: {
    paddingHorizontal: 24,
  },
  skillsList: {
    gap: 12,
  },
  skillProgressCard: {
    paddingVertical: 20,
  },
  skillHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  skillName: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: Colors.black,
  },
  skillBand: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: Colors.text.secondary,
  },
  progressBarContainer: {
    marginBottom: 12,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: Colors.gray[200],
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: Colors.black,
    borderRadius: 2,
  },
  skillStats: {
    flexDirection: "row",
  },
  skillStatText: {
    fontSize: 12,
    color: Colors.text.tertiary,
    letterSpacing: 0.3,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 64,
    paddingHorizontal: 24,
    gap: 16,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.gray[100],
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: Colors.black,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.text.tertiary,
    textAlign: "center",
  },
});
