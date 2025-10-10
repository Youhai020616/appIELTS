import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  ArrowRight,
  BookMarked,
  Target,
} from "lucide-react-native";
import Colors from "@/constants/colors";
import GlassCard from "@/components/GlassCard";
import { SKILL_NAMES, SKILL_DESCRIPTIONS, SkillType } from "@/constants/ielts";

const SKILL_CONFIGS = [
  {
    type: "listening" as SkillType,
    icon: Headphones,
    gradient: Colors.gradients.ocean,
  },
  {
    type: "reading" as SkillType,
    icon: BookOpen,
    gradient: Colors.gradients.soft,
  },
  {
    type: "writing" as SkillType,
    icon: PenTool,
    gradient: Colors.gradients.sunset,
  },
  {
    type: "speaking" as SkillType,
    icon: Mic,
    gradient: Colors.gradients.primary,
  },
];

export default function PracticeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <LinearGradient
      colors={Colors.gradients.purple}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Stack.Screen
          options={{
            title: "Practice",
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
            <Text style={styles.title}>Practice</Text>
            <Text style={styles.subtitle}>Choose a skill to improve</Text>
          </View>

          <View style={styles.skillsGrid}>
            {SKILL_CONFIGS.map((skill) => {
              const Icon = skill.icon;
              return (
                <TouchableOpacity
                  key={skill.type}
                  onPress={() => {
                    if (skill.type === "reading") {
                      router.push("/reading" as any);
                    } else {
                      console.log(`Navigate to ${skill.type}`);
                    }
                  }}
                >
                  <GlassCard
                    style={styles.skillCard}
                    intensity={30}
                    borderRadius={24}
                  >
                    <View style={styles.skillHeader}>
                      <LinearGradient
                        colors={skill.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.skillIconContainer}
                      >
                        <Icon
                          color={Colors.white}
                          size={28}
                          strokeWidth={1.5}
                        />
                      </LinearGradient>
                      <Text style={styles.skillTitle}>
                        {SKILL_NAMES[skill.type]}
                      </Text>
                    </View>
                    <Text style={styles.skillDescription}>
                      {SKILL_DESCRIPTIONS[skill.type]}
                    </Text>
                    <View style={styles.skillFooter}>
                      <View style={styles.startButton}>
                        <Text style={styles.startButtonText}>
                          Start Practice
                        </Text>
                        <ArrowRight
                          color={Colors.black}
                          size={16}
                          strokeWidth={1.5}
                        />
                      </View>
                    </View>
                  </GlassCard>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity
                style={styles.actionWrapper}
                onPress={() => console.log("Vocabulary")}
              >
                <GlassCard
                  style={styles.actionCard}
                  intensity={30}
                  borderRadius={20}
                >
                  <LinearGradient
                    colors={Colors.gradients.blue}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.actionIconContainer}
                  >
                    <BookMarked
                      color={Colors.white}
                      size={24}
                      strokeWidth={1.5}
                    />
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Vocabulary</Text>
                  <Text style={styles.actionSubtitle}>Themed lists</Text>
                </GlassCard>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionWrapper}
                onPress={() => console.log("Mock test")}
              >
                <GlassCard
                  style={styles.actionCard}
                  intensity={30}
                  borderRadius={20}
                >
                  <LinearGradient
                    colors={Colors.gradients.sunset}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.actionIconContainer}
                  >
                    <Target color={Colors.white} size={24} strokeWidth={1.5} />
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Mock Test</Text>
                  <Text style={styles.actionSubtitle}>Full exam</Text>
                </GlassCard>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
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
  skillsGrid: {
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 40,
  },
  skillCard: {
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  skillHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },
  skillIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  skillTitle: {
    fontSize: 20,
    fontWeight: "600" as const,
    color: Colors.black,
    flex: 1,
  },
  skillDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 20,
    lineHeight: 20,
  },
  skillFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    borderRadius: 20,
  },
  startButtonText: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: Colors.black,
  },
  quickActions: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: Colors.black,
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  actionsGrid: {
    flexDirection: "row",
    gap: 16,
  },
  actionWrapper: {
    flex: 1,
  },
  actionCard: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  actionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: Colors.black,
    marginBottom: 4,
    textAlign: "center",
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.text.secondary,
    textAlign: "center",
  },
});
