import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import {
  User,
  Target,
  Calendar,
  Clock,
  TrendingDown,
  ChevronRight,
  Check,
} from "lucide-react-native";
import { useUserProfile } from "@/contexts/UserProfileContext";
import Colors from "@/constants/colors";
import GlassCard from "@/components/GlassCard";
import {
  BAND_LEVELS,
  CEFR_LEVELS,
  SKILL_NAMES,
  IELTSBand,
  SkillType,
} from "@/constants/ielts";

type Section = "level" | "target" | "exam" | "daily" | "weak" | "bands" | null;

export default function ProfileScreen() {
  const { profile, updateProfile } = useUserProfile();
  const insets = useSafeAreaInsets();
  const [activeSection, setActiveSection] = useState<Section>(null);
  const [tempExamDate, setTempExamDate] = useState<string>(
    profile.examDate || "",
  );

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not set";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleSaveExamDate = () => {
    if (tempExamDate) {
      updateProfile({ examDate: tempExamDate });
    }
    setActiveSection(null);
  };

  const toggleWeakSkill = (skill: SkillType) => {
    const current = profile.weakSkills;
    const updated = current.includes(skill)
      ? current.filter((s) => s !== skill)
      : [...current, skill];
    updateProfile({ weakSkills: updated });
  };

  const updateSkillBand = (skill: SkillType, band: IELTSBand) => {
    updateProfile({
      currentBands: {
        ...profile.currentBands,
        [skill]: band,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Profile",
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
          <Text style={styles.title}>Profile</Text>
          <Text style={styles.subtitle}>Personalize your learning</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Info</Text>

          <GlassCard
            style={styles.settingsCard}
            intensity={25}
            borderRadius={20}
          >
            <TouchableOpacity
              style={styles.settingRow}
              onPress={() =>
                setActiveSection(activeSection === "level" ? null : "level")
              }
            >
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <User color={Colors.black} size={18} strokeWidth={1.5} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Current Level</Text>
                  <Text style={styles.settingValue}>{profile.level}</Text>
                </View>
              </View>
              <ChevronRight
                color={Colors.gray[400]}
                size={20}
                strokeWidth={1.5}
              />
            </TouchableOpacity>

            {activeSection === "level" && (
              <View style={styles.expandedContent}>
                <View style={styles.optionsGrid}>
                  {CEFR_LEVELS.map((level) => (
                    <TouchableOpacity
                      key={level}
                      style={[
                        styles.optionButton,
                        profile.level === level && styles.optionButtonActive,
                      ]}
                      onPress={() => {
                        updateProfile({ level });
                        setActiveSection(null);
                      }}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          profile.level === level && styles.optionTextActive,
                        ]}
                      >
                        {level}
                      </Text>
                      {profile.level === level && (
                        <Check color={Colors.white} size={16} strokeWidth={2} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={() =>
                setActiveSection(activeSection === "target" ? null : "target")
              }
            >
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Target color={Colors.black} size={18} strokeWidth={1.5} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Target Band</Text>
                  <Text style={styles.settingValue}>{profile.targetBand}</Text>
                </View>
              </View>
              <ChevronRight
                color={Colors.gray[400]}
                size={20}
                strokeWidth={1.5}
              />
            </TouchableOpacity>

            {activeSection === "target" && (
              <View style={styles.expandedContent}>
                <View style={styles.optionsGrid}>
                  {BAND_LEVELS.map((band) => (
                    <TouchableOpacity
                      key={band}
                      style={[
                        styles.optionButton,
                        profile.targetBand === band &&
                          styles.optionButtonActive,
                      ]}
                      onPress={() => {
                        updateProfile({ targetBand: band });
                        setActiveSection(null);
                      }}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          profile.targetBand === band &&
                            styles.optionTextActive,
                        ]}
                      >
                        {band}
                      </Text>
                      {profile.targetBand === band && (
                        <Check color={Colors.white} size={16} strokeWidth={2} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={() =>
                setActiveSection(activeSection === "exam" ? null : "exam")
              }
            >
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Calendar color={Colors.black} size={18} strokeWidth={1.5} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Exam Date</Text>
                  <Text style={styles.settingValue}>
                    {formatDate(profile.examDate)}
                  </Text>
                </View>
              </View>
              <ChevronRight
                color={Colors.gray[400]}
                size={20}
                strokeWidth={1.5}
              />
            </TouchableOpacity>

            {activeSection === "exam" && (
              <View style={styles.expandedContent}>
                <TextInput
                  style={styles.dateInput}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={Colors.gray[400]}
                  value={tempExamDate}
                  onChangeText={setTempExamDate}
                  keyboardType={
                    Platform.OS === "ios"
                      ? "numbers-and-punctuation"
                      : "default"
                  }
                />
                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => {
                      setTempExamDate(profile.examDate || "");
                      setActiveSection(null);
                    }}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSaveExamDate}
                  >
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={() =>
                setActiveSection(activeSection === "daily" ? null : "daily")
              }
            >
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Clock color={Colors.black} size={18} strokeWidth={1.5} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Daily Goal</Text>
                  <Text style={styles.settingValue}>
                    {profile.dailyMinutes} min
                  </Text>
                </View>
              </View>
              <ChevronRight
                color={Colors.gray[400]}
                size={20}
                strokeWidth={1.5}
              />
            </TouchableOpacity>

            {activeSection === "daily" && (
              <View style={styles.expandedContent}>
                <View style={styles.optionsGrid}>
                  {[15, 30, 45, 60, 90, 120].map((minutes) => (
                    <TouchableOpacity
                      key={minutes}
                      style={[
                        styles.optionButton,
                        profile.dailyMinutes === minutes &&
                          styles.optionButtonActive,
                      ]}
                      onPress={() => {
                        updateProfile({ dailyMinutes: minutes });
                        setActiveSection(null);
                      }}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          profile.dailyMinutes === minutes &&
                            styles.optionTextActive,
                        ]}
                      >
                        {minutes}
                      </Text>
                      {profile.dailyMinutes === minutes && (
                        <Check color={Colors.white} size={16} strokeWidth={2} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </GlassCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Focus Areas</Text>

          <GlassCard
            style={styles.settingsCard}
            intensity={25}
            borderRadius={20}
          >
            <TouchableOpacity
              style={styles.settingRow}
              onPress={() =>
                setActiveSection(activeSection === "weak" ? null : "weak")
              }
            >
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <TrendingDown
                    color={Colors.black}
                    size={18}
                    strokeWidth={1.5}
                  />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Weak Skills</Text>
                  <Text style={styles.settingValue}>
                    {profile.weakSkills.length === 0
                      ? "None selected"
                      : profile.weakSkills.length === 1
                        ? "1 skill"
                        : `${profile.weakSkills.length} skills`}
                  </Text>
                </View>
              </View>
              <ChevronRight
                color={Colors.gray[400]}
                size={20}
                strokeWidth={1.5}
              />
            </TouchableOpacity>

            {activeSection === "weak" && (
              <View style={styles.expandedContent}>
                <View style={styles.skillCheckList}>
                  {(Object.keys(SKILL_NAMES) as SkillType[]).map((skill) => (
                    <TouchableOpacity
                      key={skill}
                      style={styles.checkItem}
                      onPress={() => toggleWeakSkill(skill)}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          profile.weakSkills.includes(skill) &&
                            styles.checkboxActive,
                        ]}
                      >
                        {profile.weakSkills.includes(skill) && (
                          <Check
                            color={Colors.white}
                            size={14}
                            strokeWidth={2.5}
                          />
                        )}
                      </View>
                      <Text style={styles.checkLabel}>
                        {SKILL_NAMES[skill]}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </GlassCard>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Bands</Text>

          <GlassCard
            style={styles.settingsCard}
            intensity={25}
            borderRadius={20}
          >
            {(Object.keys(SKILL_NAMES) as SkillType[]).map((skill, index) => (
              <View key={skill}>
                {index > 0 && <View style={styles.divider} />}
                <TouchableOpacity
                  style={styles.settingRow}
                  onPress={() =>
                    setActiveSection(
                      activeSection === `band-${skill}`
                        ? null
                        : (`band-${skill}` as Section),
                    )
                  }
                >
                  <View style={styles.settingLeft}>
                    <View style={styles.settingInfo}>
                      <Text style={styles.settingLabel}>
                        {SKILL_NAMES[skill]}
                      </Text>
                      <Text style={styles.settingValue}>
                        {profile.currentBands[skill]}
                      </Text>
                    </View>
                  </View>
                  <ChevronRight
                    color={Colors.gray[400]}
                    size={20}
                    strokeWidth={1.5}
                  />
                </TouchableOpacity>

                {activeSection === `band-${skill}` && (
                  <View style={styles.expandedContent}>
                    <View style={styles.optionsGrid}>
                      {BAND_LEVELS.map((band) => (
                        <TouchableOpacity
                          key={band}
                          style={[
                            styles.optionButton,
                            profile.currentBands[skill] === band &&
                              styles.optionButtonActive,
                          ]}
                          onPress={() => {
                            updateSkillBand(skill, band);
                            setActiveSection(null);
                          }}
                        >
                          <Text
                            style={[
                              styles.optionText,
                              profile.currentBands[skill] === band &&
                                styles.optionTextActive,
                            ]}
                          >
                            {band}
                          </Text>
                          {profile.currentBands[skill] === band && (
                            <Check
                              color={Colors.white}
                              size={16}
                              strokeWidth={2}
                            />
                          )}
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            ))}
          </GlassCard>
        </View>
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
  section: {
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: Colors.black,
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  settingsCard: {
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 16,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gray[100],
    alignItems: "center",
    justifyContent: "center",
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: Colors.black,
    marginBottom: 4,
  },
  settingValue: {
    fontSize: 13,
    color: Colors.text.tertiary,
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.glass.border,
    marginLeft: 72,
  },
  expandedContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "rgba(0, 0, 0, 0.02)",
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderWidth: 1,
    borderColor: Colors.glass.border,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minWidth: 70,
    justifyContent: "center",
  },
  optionButtonActive: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "500" as const,
    color: Colors.black,
  },
  optionTextActive: {
    color: Colors.white,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: Colors.glass.border,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: Colors.black,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 8,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.glass.border,
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: 8,
  },
  cancelButtonText: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: Colors.black,
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: Colors.black,
    alignItems: "center",
    borderRadius: 8,
  },
  saveButtonText: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: Colors.white,
  },
  skillCheckList: {
    gap: 12,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.glass.border,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: Colors.black,
    borderColor: Colors.black,
  },
  checkLabel: {
    fontSize: 14,
    fontWeight: "500" as const,
    color: Colors.black,
  },
});
