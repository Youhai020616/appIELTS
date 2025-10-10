import OpenAI from 'openai';

// DeepSeek API 配置
const DEEPSEEK_API_KEY = 'sk-c20c5fada6d249018fb79545f8bc9c15';
const DEEPSEEK_BASE_URL = 'https://api.deepseek.com';

// 创建 OpenAI 客户端实例 (DeepSeek 兼容 OpenAI API)
const client = new OpenAI({
  apiKey: DEEPSEEK_API_KEY,
  baseURL: DEEPSEEK_BASE_URL,
  dangerouslyAllowBrowser: true, // 允许在浏览器环境中使用
});

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
}

/**
 * IELTS 辅导系统提示词
 */
const IELTS_SYSTEM_PROMPT = `You are an expert IELTS (International English Language Testing System) tutor with extensive experience in helping students prepare for all four sections: Listening, Reading, Writing, and Speaking.

Your responsibilities:
1. Provide personalized guidance based on the student's current level and target band score
2. Explain grammar, vocabulary, and test strategies clearly and concisely
3. Generate practice questions and provide detailed feedback
4. Share tips and techniques for improving test performance
5. Be encouraging and supportive while maintaining high standards

Always respond in a friendly, professional manner. If asked about topics unrelated to IELTS preparation, politely redirect the conversation back to IELTS learning.`;

/**
 * 发送聊天消息到 DeepSeek AI
 * @param messages 消息历史记录
 * @param options 可选配置
 * @returns AI 的回复
 */
export async function sendChatMessage(
  messages: Message[],
  options: ChatOptions = {}
): Promise<string> {
  try {
    const {
      model = 'deepseek-chat',
      temperature = 0.7,
      maxTokens = 2000,
      systemPrompt = IELTS_SYSTEM_PROMPT,
    } = options;

    // 构建完整的消息数组
    const fullMessages: Message[] = [
      { role: 'system', content: systemPrompt },
      ...messages,
    ];

    // 调用 DeepSeek API
    const response = await client.chat.completions.create({
      model,
      messages: fullMessages,
      temperature,
      max_tokens: maxTokens,
      stream: false,
    });

    // 提取 AI 回复
    const assistantMessage = response.choices[0]?.message?.content || '';

    if (!assistantMessage) {
      throw new Error('No response from AI');
    }

    return assistantMessage;
  } catch (error) {
    console.error('DeepSeek API Error:', error);
    throw new Error(
      error instanceof Error
        ? `AI service error: ${error.message}`
        : 'Failed to get AI response'
    );
  }
}

/**
 * 流式发送聊天消息 (用于实时显示 AI 回复)
 * @param messages 消息历史记录
 * @param onChunk 收到新文本块时的回调函数
 * @param options 可选配置
 */
export async function sendChatMessageStream(
  messages: Message[],
  onChunk: (text: string) => void,
  options: ChatOptions = {}
): Promise<void> {
  try {
    const {
      model = 'deepseek-chat',
      temperature = 0.7,
      maxTokens = 2000,
      systemPrompt = IELTS_SYSTEM_PROMPT,
    } = options;

    const fullMessages: Message[] = [
      { role: 'system', content: systemPrompt },
      ...messages,
    ];

    const stream = await client.chat.completions.create({
      model,
      messages: fullMessages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        onChunk(content);
      }
    }
  } catch (error) {
    console.error('DeepSeek Stream Error:', error);
    throw new Error(
      error instanceof Error
        ? `AI streaming error: ${error.message}`
        : 'Failed to stream AI response'
    );
  }
}

/**
 * 生成 IELTS 练习题
 * @param section IELTS 部分 (listening, reading, writing, speaking)
 * @param difficulty 难度级别
 * @returns 练习题内容
 */
export async function generateIELTSPractice(
  section: 'listening' | 'reading' | 'writing' | 'speaking',
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate'
): Promise<string> {
  const prompt = `Generate a practice ${section} exercise for IELTS preparation at ${difficulty} level. Include clear instructions and sample questions.`;

  return sendChatMessage([{ role: 'user', content: prompt }]);
}

/**
 * 评估学生回答
 * @param question 问题
 * @param answer 学生的答案
 * @param section IELTS 部分
 * @returns 评估反馈
 */
export async function evaluateAnswer(
  question: string,
  answer: string,
  section: 'listening' | 'reading' | 'writing' | 'speaking'
): Promise<string> {
  const prompt = `As an IELTS tutor, evaluate this ${section} answer:

Question: ${question}

Student Answer: ${answer}

Please provide:
1. Band score estimation (1-9)
2. Strengths
3. Areas for improvement
4. Specific suggestions`;

  return sendChatMessage([{ role: 'user', content: prompt }]);
}

export default {
  sendChatMessage,
  sendChatMessageStream,
  generateIELTSPractice,
  evaluateAnswer,
};
