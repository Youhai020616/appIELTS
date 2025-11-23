import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { IELTSLevel, IELTSBand, SkillType } from '@/constants/ielts';
import { trpc } from '@/lib/trpc';

export interface UserProfile {
  level: IELTSLevel;
  targetBand: IELTSBand;
  examDate: string | null;
  dailyMinutes: number;
  weakSkills: SkillType[];
  currentBands: Record<SkillType, IELTSBand>;
}

export interface PracticeRecord {
  id: string;
  skillType: SkillType;
  date: string;
  score: number;
  duration: number;
  topic: string;
}

const DEFAULT_PROFILE: UserProfile = {
  level: 'B1',
  targetBand: 6.5,
  examDate: null,
  dailyMinutes: 60,
  weakSkills: [],
  currentBands: {
    listening: 5.5,
    reading: 5.5,
    writing: 5.0,
    speaking: 5.0,
  },
};

// Simplified user ID for demo - in real app, this would come from auth
const DEMO_USER_ID = 'user_123';

export const [UserProfileProvider, useUserProfile] = createContextHook(() => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [practiceRecords, setPracticeRecords] = useState<PracticeRecord[]>([]);

  // tRPC Queries
  const userQuery = trpc.user.getProfile.useQuery({ userId: DEMO_USER_ID });
  const practiceQuery = trpc.practice.getHistory.useQuery({ userId: DEMO_USER_ID, limit: 50 });

  // tRPC Mutations
  const updateProfileMutation = trpc.user.createOrUpdateProfile.useMutation();
  const logPracticeMutation = trpc.practice.logSession.useMutation();

  const isLoading = userQuery.isLoading || practiceQuery.isLoading;

  useEffect(() => {
    if (userQuery.data?.user) {
      const u = userQuery.data.user;
      const b = userQuery.data.bands;

      const loadedProfile: UserProfile = {
        level: (u.level as IELTSLevel) || 'B1',
        targetBand: (u.targetBand as IELTSBand) || 6.5,
        examDate: u.examDate || null,
        dailyMinutes: u.dailyMinutes || 60,
        weakSkills: u.weakSkills ? JSON.parse(u.weakSkills) : [],
        currentBands: {
          listening: (b?.listening as IELTSBand) || 5.5,
          reading: (b?.reading as IELTSBand) || 5.5,
          writing: (b?.writing as IELTSBand) || 5.0,
          speaking: (b?.speaking as IELTSBand) || 5.0,
        },
      };
      setProfile(loadedProfile);
    }
  }, [userQuery.data]);

  useEffect(() => {
    if (practiceQuery.data) {
      const records = practiceQuery.data.map(r => ({
        id: r.id,
        skillType: r.skillType as SkillType,
        date: r.date,
        score: r.score || 0,
        duration: r.duration,
        topic: r.notes || '', // Map notes to topic for now
      }));
      setPracticeRecords(records);
    }
  }, [practiceQuery.data]);

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    // Optimistic update
    const newProfile = { ...profile, ...updates };
    setProfile(newProfile);

    // Sync to backend
    updateProfileMutation.mutate({
      userId: DEMO_USER_ID,
      name: "User", // Default
      level: newProfile.level,
      targetBand: newProfile.targetBand,
      examDate: newProfile.examDate,
      dailyMinutes: newProfile.dailyMinutes,
      weakSkills: newProfile.weakSkills,
      currentBands: newProfile.currentBands,
    });
  }, [profile, updateProfileMutation]);

  const addPracticeRecord = useCallback(async (record: Omit<PracticeRecord, 'id'>) => {
    // Sync to backend
    logPracticeMutation.mutate({
      userId: DEMO_USER_ID,
      skillType: record.skillType,
      duration: record.duration,
      score: record.score,
      date: record.date,
    }, {
      onSuccess: () => {
        // Refetch to get updated list
        practiceQuery.refetch();
      }
    });
  }, [logPracticeMutation, practiceQuery]);

  const getRecentPractice = useCallback((days: number = 7): PracticeRecord[] => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return practiceRecords.filter(
      (record) => new Date(record.date) >= cutoff
    );
  }, [practiceRecords]);

  const getSkillStats = useCallback((skillType: SkillType) => {
    const records = practiceRecords.filter((r) => r.skillType === skillType);
    if (records.length === 0) {
      return { count: 0, avgScore: 0, totalMinutes: 0 };
    }
    const totalScore = records.reduce((sum, r) => sum + r.score, 0);
    const totalMinutes = records.reduce((sum, r) => sum + r.duration, 0);
    return {
      count: records.length,
      avgScore: totalScore / records.length,
      totalMinutes,
    };
  }, [practiceRecords]);

  return useMemo(() => ({
    profile,
    updateProfile,
    practiceRecords,
    addPracticeRecord,
    getRecentPractice,
    getSkillStats,
    isLoading,
  }), [profile, updateProfile, practiceRecords, addPracticeRecord, getRecentPractice, getSkillStats, isLoading]);
});
