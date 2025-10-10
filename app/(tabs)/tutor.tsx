import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import { Send, Bot, User, AlertCircle, Sparkles } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import GlassCard from "@/components/GlassCard";
import {
  sendChatMessageStream,
  type Message as AIMessage,
} from "@/services/deepseek";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export default function TutorScreen() {
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [streamingMessage, setStreamingMessage] = useState<string>("");
  const scrollViewRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();

  // 自动滚动到底部
  useEffect(() => {
    if (scrollViewRef.current && (messages.length > 0 || streamingMessage)) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, streamingMessage]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: Date.now(),
    };

    // 添加用户消息
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setError(null);
    setIsLoading(true);
    setStreamingMessage("");

    try {
      // 准备发送给 AI 的消息历史
      const aiMessages: AIMessage[] = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      let fullResponse = "";

      // 使用流式 API
      await sendChatMessageStream(aiMessages, (chunk: string) => {
        fullResponse += chunk;
        setStreamingMessage(fullResponse);
      });

      // 流式响应完成后，添加完整的 AI 回复
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: fullResponse,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setStreamingMessage("");
    } catch (err) {
      console.error("Chat error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to get AI response. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionPress = (suggestion: string) => {
    setInput(suggestion);
  };

  const clearError = () => {
    setError(null);
  };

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
            title: "AI Tutor",
            headerTransparent: true,
            headerBlurEffect: "light",
          }}
        />
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={[
              styles.messagesContent,
              { paddingTop: insets.top + 60 },
            ]}
            showsVerticalScrollIndicator={false}
          >
            {messages.length === 0 && !isLoading && (
              <View style={styles.emptyState}>
                <View style={styles.iconContainer}>
                  <Sparkles
                    color={Colors.gradients.primary[0]}
                    size={48}
                    strokeWidth={1.5}
                  />
                </View>
                <Text style={styles.emptyTitle}>AI Tutor</Text>
                <Text style={styles.emptySubtitle}>
                  Your personal IELTS preparation assistant
                </Text>
                <View style={styles.suggestions}>
                  <GlassCard style={styles.suggestionCard}>
                    <TouchableOpacity
                      style={styles.suggestionChip}
                      onPress={() =>
                        handleSuggestionPress(
                          "Generate a listening practice for Part 2",
                        )
                      }
                    >
                      <Text style={styles.suggestionText}>
                        🎧 Listening practice
                      </Text>
                    </TouchableOpacity>
                  </GlassCard>
                  <GlassCard style={styles.suggestionCard}>
                    <TouchableOpacity
                      style={styles.suggestionChip}
                      onPress={() =>
                        handleSuggestionPress(
                          "Create a personalized study plan for me",
                        )
                      }
                    >
                      <Text style={styles.suggestionText}>📚 Study plan</Text>
                    </TouchableOpacity>
                  </GlassCard>
                  <GlassCard style={styles.suggestionCard}>
                    <TouchableOpacity
                      style={styles.suggestionChip}
                      onPress={() =>
                        handleSuggestionPress(
                          "Give me vocabulary for technology topic",
                        )
                      }
                    >
                      <Text style={styles.suggestionText}>
                        💡 Vocabulary tips
                      </Text>
                    </TouchableOpacity>
                  </GlassCard>
                  <GlassCard style={styles.suggestionCard}>
                    <TouchableOpacity
                      style={styles.suggestionChip}
                      onPress={() =>
                        handleSuggestionPress(
                          "How can I improve my writing Task 2?",
                        )
                      }
                    >
                      <Text style={styles.suggestionText}>
                        ✍️ Writing strategies
                      </Text>
                    </TouchableOpacity>
                  </GlassCard>
                </View>
              </View>
            )}

            {messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageRow,
                  message.role === "user"
                    ? styles.userRow
                    : styles.assistantRow,
                ]}
              >
                <View style={styles.messageIcon}>
                  {message.role === "user" ? (
                    <View style={styles.userIconContainer}>
                      <User color={Colors.white} size={16} strokeWidth={1.5} />
                    </View>
                  ) : (
                    <View style={styles.botIconContainer}>
                      <Bot color={Colors.white} size={16} strokeWidth={1.5} />
                    </View>
                  )}
                </View>
                <GlassCard
                  style={[
                    styles.messageBubble,
                    message.role === "user"
                      ? styles.userBubble
                      : styles.assistantBubble,
                  ]}
                  intensity={30}
                  borderRadius={20}
                  padding={16}
                >
                  <Text
                    style={[
                      styles.messageText,
                      message.role === "user"
                        ? styles.userText
                        : styles.assistantText,
                    ]}
                  >
                    {message.content}
                  </Text>
                </GlassCard>
              </View>
            ))}

            {streamingMessage && (
              <View style={[styles.messageRow, styles.assistantRow]}>
                <View style={styles.messageIcon}>
                  <View style={styles.botIconContainer}>
                    <Bot color={Colors.white} size={16} strokeWidth={1.5} />
                  </View>
                </View>
                <GlassCard
                  style={[styles.messageBubble, styles.assistantBubble]}
                  intensity={30}
                  borderRadius={20}
                  padding={16}
                >
                  <Text style={styles.assistantText}>{streamingMessage}</Text>
                  <View style={styles.typingIndicator}>
                    <View style={[styles.dot, styles.dot1]} />
                    <View style={[styles.dot, styles.dot2]} />
                    <View style={[styles.dot, styles.dot3]} />
                  </View>
                </GlassCard>
              </View>
            )}

            {isLoading && !streamingMessage && (
              <View style={[styles.messageRow, styles.assistantRow]}>
                <View style={styles.messageIcon}>
                  <View style={styles.botIconContainer}>
                    <Bot color={Colors.white} size={16} strokeWidth={1.5} />
                  </View>
                </View>
                <GlassCard
                  style={[styles.messageBubble, styles.assistantBubble]}
                  intensity={30}
                  borderRadius={20}
                  padding={16}
                >
                  <ActivityIndicator size="small" color={Colors.black} />
                </GlassCard>
              </View>
            )}
          </ScrollView>

          {error && (
            <GlassCard
              style={styles.errorContainer}
              intensity={40}
              borderRadius={12}
            >
              <View style={styles.errorContent}>
                <AlertCircle color={Colors.error} size={16} strokeWidth={1.5} />
                <Text style={styles.errorText}>{error}</Text>
                <TouchableOpacity
                  onPress={clearError}
                  style={styles.errorClose}
                >
                  <Text style={styles.errorCloseText}>✕</Text>
                </TouchableOpacity>
              </View>
            </GlassCard>
          )}

          <GlassCard
            style={styles.inputContainer}
            intensity={40}
            borderRadius={24}
          >
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder="Ask your AI tutor..."
                placeholderTextColor={Colors.text.tertiary}
                multiline
                maxLength={1000}
                editable={!isLoading}
              />
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  (!input.trim() || isLoading) && styles.sendButtonDisabled,
                ]}
                onPress={handleSend}
                disabled={!input.trim() || isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color={Colors.white} />
                ) : (
                  <LinearGradient
                    colors={Colors.gradients.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.sendButtonGradient}
                  >
                    <Send color={Colors.white} size={18} strokeWidth={1.5} />
                  </LinearGradient>
                )}
              </TouchableOpacity>
            </View>
          </GlassCard>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  emptyTitle: {
    fontSize: 28,
    fontWeight: "600" as const,
    color: Colors.black,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  emptySubtitle: {
    fontSize: 15,
    color: Colors.text.secondary,
    textAlign: "center",
    marginBottom: 20,
  },
  suggestions: {
    gap: 12,
    width: "100%",
  },
  suggestionCard: {
    width: "100%",
  },
  suggestionChip: {
    paddingVertical: 4,
  },
  suggestionText: {
    fontSize: 15,
    color: Colors.black,
    fontWeight: "500" as const,
    textAlign: "center",
  },
  messageRow: {
    flexDirection: "row",
    marginBottom: 16,
    alignItems: "flex-start",
    gap: 12,
  },
  userRow: {
    justifyContent: "flex-end",
  },
  assistantRow: {
    justifyContent: "flex-start",
  },
  messageIcon: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  userIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gradients.primary[0],
    alignItems: "center",
    justifyContent: "center",
  },
  botIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gradients.ocean[0],
    alignItems: "center",
    justifyContent: "center",
  },
  messageBubble: {
    maxWidth: "75%",
  },
  userBubble: {
    alignSelf: "flex-end",
  },
  assistantBubble: {
    alignSelf: "flex-start",
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: Colors.black,
  },
  assistantText: {
    color: Colors.black,
  },
  typingIndicator: {
    flexDirection: "row",
    gap: 4,
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.text.tertiary,
  },
  dot1: {
    opacity: 0.4,
  },
  dot2: {
    opacity: 0.6,
  },
  dot3: {
    opacity: 0.8,
  },
  errorContainer: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  errorContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: Colors.error,
    fontWeight: "500" as const,
  },
  errorClose: {
    padding: 4,
  },
  errorCloseText: {
    fontSize: 18,
    color: Colors.error,
    fontWeight: "600" as const,
  },
  inputContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.black,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonGradient: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});
