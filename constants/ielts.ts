export type IELTSLevel = 'A2' | 'B1' | 'B2' | 'C1';
export type IELTSBand = 4.0 | 4.5 | 5.0 | 5.5 | 6.0 | 6.5 | 7.0 | 7.5 | 8.0 | 8.5 | 9.0;
export type SkillType = 'listening' | 'reading' | 'writing' | 'speaking';

export const SKILL_NAMES: Record<SkillType, string> = {
  listening: '听力 Listening',
  reading: '阅读 Reading',
  writing: '写作 Writing',
  speaking: '口语 Speaking',
};

export const SKILL_DESCRIPTIONS: Record<SkillType, string> = {
  listening: '4 sections, 40 questions, 30 minutes',
  reading: '3 passages, 40 questions, 60 minutes',
  writing: 'Task 1 + Task 2, 60 minutes',
  speaking: 'Part 1-3, 11-14 minutes',
};

export const BAND_LEVELS: IELTSBand[] = [4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];

export const CEFR_LEVELS: IELTSLevel[] = ['A2', 'B1', 'B2', 'C1'];

export const BAND_TO_CEFR: Record<number, IELTSLevel> = {
  4.0: 'A2',
  4.5: 'A2',
  5.0: 'B1',
  5.5: 'B1',
  6.0: 'B2',
  6.5: 'B2',
  7.0: 'C1',
  7.5: 'C1',
  8.0: 'C1',
  8.5: 'C1',
  9.0: 'C1',
};
