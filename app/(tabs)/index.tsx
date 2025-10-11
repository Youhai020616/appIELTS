import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import {
  Calendar,
  Clock,
  TrendingUp,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ArrowRight,
  Target,
} from "lucide-react-native";
import { useUserProfile } from "@/contexts/UserProfileContext";
import Colors from "@/constants/colors";
import GlassCard from "@/components/GlassCard";
import { SKILL_NAMES } from "@/constants/ielts";

export default function HomeScreen() {
  const { profile, getRecentPractice, getSkillStats } = useUserProfile();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const recentPractice = getRecentPractice(7);
  const totalMinutesThisWeek = recentPractice.reduce(
    (sum, r) => sum + r.duration,
    0,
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
    const diff = Math.ceil(
      (exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
    return diff;
  };

  const daysUntilExam = getDaysUntilExam();

  return (
    <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.greeting}>IELTS Prep</Text>
            <Text style={styles.subtitle}>Your journey to success</Text>
          </View>

          <GlassCard style={styles.targetCard} intensity={30} borderRadius={24}>
            <View style={styles.targetHeader}>
              <Target
                color={Colors.black}
                size={24}
                strokeWidth={1.5}
              />
              <Text style={styles.targetTitle}>Your Goals</Text>
            </View>
            <View style={styles.targetRow}>
              <View style={styles.targetItem}>
                <Text style={styles.targetLabel}>Target Band</Text>
                <Text style={styles.targetValue}>{profile.targetBand}</Text>
              </View>
              <View style={styles.targetDivider} />
              <View style={styles.targetItem}>
                <Text style={styles.targetLabel}>Current Level</Text>
                <Text style={styles.targetValue}>{profile.level}</Text>
              </View>
              {daysUntilExam !== null && (
                <>
                  <View style={styles.targetDivider} />
                  <View style={styles.targetItem}>
                    <Text style={styles.targetLabel}>Days Left</Text>
                    <Text style={[styles.targetValue, styles.urgentValue]}>
                      {daysUntilExam}
                    </Text>
                  </View>
                </>
              )}
            </View>
          </GlassCard>

          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>This Week's Progress</Text>
            <View style={styles.statsGrid}>
              <GlassCard
                style={styles.statCard}
                intensity={25}
                borderRadius={20}
              >
                <View style={styles.statIconContainer}>
                  <Clock color={Colors.black} size={20} strokeWidth={1.5} />
                </View>
                <Text style={styles.statValue}>{totalMinutesThisWeek}</Text>
                <Text style={styles.statLabel}>Minutes</Text>
              </GlassCard>
              <GlassCard
                style={styles.statCard}
                intensity={25}
                borderRadius={20}
              >
                <View style={styles.statIconContainer}>
                  <TrendingUp
                    color={Colors.black}
                    size={20}
                    strokeWidth={1.5}
                  />
                </View>
                <Text style={styles.statValue}>{recentPractice.length}</Text>
                <Text style={styles.statLabel}>Sessions</Text>
              </GlassCard>
              <GlassCard
                style={styles.statCard}
                intensity={25}
                borderRadius={20}
              >
                <View style={styles.statIconContainer}>
                  <Calendar color={Colors.black} size={20} strokeWidth={1.5} />
                </View>
                <Text style={styles.statValue}>
                  {Math.round(totalMinutesThisWeek / 7)}
                </Text>
                <Text style={styles.statLabel}>Avg/Day</Text>
              </GlassCard>
            </View>
          </View>

          <View style={styles.skillsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Skills Training</Text>
              <TouchableOpacity onPress={() => router.push("/(tabs)/progress")}>
                <GlassCard
                  style={styles.viewAllButton}
                  intensity={20}
                  borderRadius={20}
                >
                  <Text style={styles.viewAllText}>View All</Text>
                  <ArrowRight
                    color={Colors.black}
                    size={16}
                    strokeWidth={1.5}
                  />
                </GlassCard>
              </TouchableOpacity>
            </View>
            <View style={styles.skillsGrid}>
              {(Object.keys(skillIcons) as (keyof typeof skillIcons)[]).map(
                (skill) => {
                  const Icon = skillIcons[skill];
                  const stats = getSkillStats(skill);
                  const currentBand = profile.currentBands[skill];

                  return (
                    <TouchableOpacity
                      key={skill}
                      onPress={() => router.push("/(tabs)/practice")}
                      style={styles.skillCardWrapper}
                    >
                      <GlassCard
                        style={styles.skillCard}
                        intensity={25}
                        borderRadius={20}
                      >
                        <View style={styles.skillIconContainer}>
                          <Icon
                            color={Colors.black}
                            size={28}
                            strokeWidth={1.5}
                          />
                        </View>
                        <Text style={styles.skillName}>
                          {SKILL_NAMES[skill]}
                        </Text>
                        <View style={styles.skillStats}>
                          <Text style={styles.skillStatsText}>
                            {stats.count} practices
                          </Text>
                        </View>
                        <View style={styles.skillBandContainer}>
                          <Text style={styles.skillBandLabel}>Band</Text>
                          <Text style={styles.skillBandValue}>{currentBand}</Text>
                        </View>
                      </GlassCard>
                    </TouchableOpacity>
                  );
                },
              )}
            </View>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/(tabs)/practice")}
            style={styles.ctaButtonContainer}
          >
            <View style={styles.ctaButton}>
              <Text style={styles.ctaText}>Start Practice Session</Text>
              <ArrowRight color={Colors.white} size={20} strokeWidth={1.5} />
            </View>
          </TouchableOpacity>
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
  greeting: {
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
  targetCard: {
    marginHorizontal: 24,
    marginBottom: 32,
  },
  targetHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  targetTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: Colors.black,
  },
  targetRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  targetItem: {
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
  urgentValue: {
    color: Colors.black,
  },
  targetDivider: {
    width: 1,
    backgroundColor: Colors.glass.border,
    marginHorizontal: 12,
  },
  statsSection: {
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
  statsGrid: {
    flexDirection: "row",
    gap: 12,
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
    fontSize: 24,
    fontWeight: "700" as const,
    color: Colors.black,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.text.secondary,
    fontWeight: "500" as const,
  },
  skillsSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: "500" as const,
    color: Colors.black,
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  skillCardWrapper: {
    width: "48%",
  },
  skillCard: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  skillIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.gray[100],
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: Colors.black,
    marginBottom: 8,
    textAlign: "center",
  },
  skillStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  skillStatsText: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  skillStatsDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.text.tertiary,
  },
  skillBandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.gray[100],
  },
  skillBandLabel: {
    fontSize: 11,
    fontWeight: "500" as const,
    color: Colors.text.secondary,
  },
  skillBandValue: {
    fontSize: 14,
    fontWeight: "700" as const,
    color: Colors.black,
  },
  ctaButtonContainer: {
    marginHorizontal: 24,
  },
  ctaButton: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Colors.black,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: Colors.white,
    letterSpacing: 0.3,
  },
});
