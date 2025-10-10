import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { IELTSLevel, IELTSBand, SkillType } from '@/constants/ielts';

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

const STORAGE_KEY = '@ielts_user_profile';
const PRACTICE_KEY = '@ielts_practice_records';

export const [UserProfileProvider, useUserProfile] = createContextHook(() => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [practiceRecords, setPracticeRecords] = useState<PracticeRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadProfile();
    loadPracticeRecords();
  }, []);

  const loadProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProfile(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadPracticeRecords = async () => {
    try {
      const stored = await AsyncStorage.getItem(PRACTICE_KEY);
      if (stored) {
        setPracticeRecords(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load practice records:', error);
    }
  };

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    const newProfile = { ...profile, ...updates };
    setProfile(newProfile);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    } catch (error) {
      console.error('Failed to save profile:', error);
    }
  }, [profile]);

  const addPracticeRecord = useCallback(async (record: Omit<PracticeRecord, 'id'>) => {
    const newRecord: PracticeRecord = {
      ...record,
      id: Date.now().toString(),
    };
    const newRecords = [newRecord, ...practiceRecords];
    setPracticeRecords(newRecords);
    try {
      await AsyncStorage.setItem(PRACTICE_KEY, JSON.stringify(newRecords));
    } catch (error) {
      console.error('Failed to save practice record:', error);
    }
  }, [practiceRecords]);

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
