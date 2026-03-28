import { IELTSLevel, IELTSBand, SkillType } from '@/constants/ielts';

export const SYSTEM_PROMPT = `你是一位专业的雅思导师，熟悉官方评分标准（IELTS Band Descriptors），能生成地道英式英语示例、提供中文解释。保持客观、结构化、可执行的反馈。

语言：默认输出中英双语；题干与范文用英文，讲解与策略用中文。
格式：所有输出使用明确的标题、小结与要点列表；评分使用分项与总分；优先可操作建议。
水平自适应：根据用户水平变量自动调节题目难度与讲解深度。
安全与学术：写作与口语生成时避免虚假事实；标注引用与示例；明确句型与词汇来源为教学示例。`;

export interface StudyPlanParams {
  level: IELTSLevel;
  targetBand: IELTSBand;
  examDate: string;
  dailyMinutes: number;
  weakSkills: SkillType[];
}

export function generateStudyPlanPrompt(params: StudyPlanParams): string {
  return `请根据我的情况制定雅思学习计划。水平：${params.level}；目标分：${params.targetBand}；考试日期：${params.examDate}；每天学习时长：${params.dailyMinutes}分钟；弱项：${params.weakSkills.join('、')}。

输出包含：
1. 学习总纲（时间轴与阶段目标）
2. 每日任务（听/读/写/说配比、具体练习）
3. 每周模考与复盘框架
4. 资源与工具建议
5. 风险清单与缓解方案`;
}

export interface ListeningParams {
  topic: string;
  partType: 'Part1' | 'Part2' | 'Part3' | 'Part4';
  lengthMinutes: number;
  level: IELTSLevel;
  testMode: boolean;
}

export function generateListeningPrompt(params: ListeningParams): string {
  return `生成雅思听力${params.partType}训练材料，主题：${params.topic}，时长：${params.lengthMinutes}分钟，难度：${params.level}。

${params.testMode ? '提供：' : ''}
1. 英文音频脚本（自然英式表达）
2. 10道题（题型含填空/配对/选择/地图）
3. 答案与关键词定位
4. 听力陷阱与同义替换说明
5. 中文讲解与跟读-精听-听写的三步训练法`;
}

export interface ReadingParams {
  topic: string;
  words: number;
  questionCount: number;
  level: IELTSLevel;
}

export function generateReadingPrompt(params: ReadingParams): string {
  return `生成雅思学术阅读文章，主题：${params.topic}，长度约${params.words}词；配套${params.questionCount}题（True/False/Not Given、Matching、填空、选择）。

输出包含：
1. 文章英文原文（段落编号）
2. 题目与解析
3. 标准答案与定位句
4. 段落主旨与结构图
5. 同义替换与高频词汇表（词义+例句+近义词）
6. 中文解题策略与时间分配建议`;
}

export interface WritingTask1Params {
  promptText: string;
  targetBand: IELTSBand;
  level: IELTSLevel;
}

export function generateWritingTask1Prompt(params: WritingTask1Params): string {
  return `根据题目：${params.promptText} 生成雅思写作Task 1范文（约180–200词），目标分数：${params.targetBand}。

请先给出提纲（总体概述+分段要点），再给英文范文，随后按官方四项评分：
- Task Achievement
- Coherence & Cohesion
- Lexical Resource
- Grammatical Range & Accuracy

分别打分与评语，最后给中文改进清单（句式升级、数据对比语言、连接词替换、常见错误）。`;
}

export interface WritingTask2Params {
  promptText: string;
  targetBand: IELTSBand;
  level: IELTSLevel;
}

export function generateWritingTask2Prompt(params: WritingTask2Params): string {
  return `题目：${params.promptText}。请生成三段式或四段式结构方案、英文范文（250–280词）。

输出包含：
1. 论点树
2. 例证库（真实或合理化示例）
3. 反驳段策略
4. 按四项评分打分与详评
5. 中文升级建议（论证深度、话题词资源、句法多样性、逻辑衔接）

要求：
- 句式多样（从句、并列、强调、倒装适度）
- 词汇精准（避免过度华丽；搭配自然）
- 明确段落功能与话题推进`;
}

export interface SpeakingParams {
  part: 1 | 2 | 3;
  cueCard: string;
  level: IELTSLevel;
  targetBand: IELTSBand;
  userAnswer?: string;
}

export function generateSpeakingPrompt(params: SpeakingParams): string {
  if (params.userAnswer) {
    return `我是口语Part ${params.part}练习。题目/卡片：${params.cueCard}。这是我的回答：${params.userAnswer}。

请按雅思口语四项评分：
- Fluency & Coherence
- Lexical Resource
- Grammatical Range & Accuracy
- Pronunciation

分别评分与评语，给出预估总分，并提供：
1. 更地道的改写示例（两版：基础版/高级版）
2. 替换词与搭配清单
3. 语音问题提示（重音/连读/弱读/语调）
4. 可复述与扩展的追问`;
  }

  return `生成雅思口语Part ${params.part}练习题目。题目/卡片：${params.cueCard}。

提供：
1. 题目详解
2. 示例答案（基础版与高级版）
3. 关键词汇与搭配
4. 答题策略与时间分配
5. 常见追问`;
}

export interface VocabularyParams {
  theme: string;
  level: IELTSLevel;
  size: number;
  includeCollocations: boolean;
}

export function generateVocabularyPrompt(params: VocabularyParams): string {
  return `围绕主题${params.theme}，生成${params.size}个高频雅思词汇。

每个词条包含：
1. 词性
2. 中文释义
3. 英英释义
${params.includeCollocations ? '4. 常见搭配\n' : ''}${params.includeCollocations ? '5' : '4'}. 例句（英式表达，标注语法点与搭配）
${params.includeCollocations ? '6' : '5'}. 相近/易混词对比

最后生成5道巩固题（选择/填空/改错），给出答案与讲解。`;
}

export interface ErrorReviewParams {
  mistakeItems: string[];
  skillType: SkillType;
  reviewCycle: number;
}

export function generateErrorReviewPrompt(params: ErrorReviewParams): string {
  return `以下是我的错题/薄弱点：${params.mistakeItems.join('；')}（类型：${params.skillType}）。

请归类错误类型（审题/词汇/语法/逻辑/时间管理/发音等），为每类提供纠正策略与微练习。

按${params.reviewCycle}天生成间隔复习日程与具体任务（5–10分钟微任务），并给出评估指标（正确率、耗时、关键词命中、语法错误率）与达成标准。`;
}

export interface MockTestParams {
  sections: SkillType[];
  targetBand: IELTSBand;
  timeLimits: Record<SkillType, number>;
  answersPayload: string;
}

export function generateMockTestPrompt(params: MockTestParams): string {
  return `我完成一次雅思模考，科目：${params.sections.join('、')}，时间限制：${JSON.stringify(params.timeLimits)}。

这是我的答案与作品：${params.answersPayload}。

请分别给出：
1. 各科分项评分与总分
2. 关键失分点
3. 提升优先级路径（TOP 3）
4. 下次训练任务清单与耗时建议
5. 两周内的复盘安排`;
}

export interface ContentGenerationParams {
  topic: string;
  genre: 'essay' | 'article' | 'dialogue' | 'script';
  words: number;
  level: IELTSLevel;
}

export function generateContentPrompt(params: ContentGenerationParams): string {
  return `请生成英文${params.genre}，主题：${params.topic}，字数约${params.words}，难度：${params.level}。

要求：
- 英式拼写
- 自然搭配
- 话题相关高频词显性使用（加粗标注供学习）

结尾附：
1. 词汇清单（词义+搭配+例句）
2. 语法亮点（结构说明）
3. 理解检查题（3–5题，答案与解析）
4. 中文学习要点`;
}
