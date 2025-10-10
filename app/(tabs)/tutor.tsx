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
import { Send, Bot, User, AlertCircle } from "lucide-react-native";
import Colors from "@/constants/colors";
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
  const scrollViewRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();

  // 自动滚动到底部
  useEffect(() => {
    if (scrollViewRef.current && messages.length > 0) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setError(null);
    setIsLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, assistantMessage]);

    try {
      const aiMessages: AIMessage[] = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      await sendChatMessageStream(
        aiMessages,
        (chunk: string) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMessageId
                ? { ...msg, content: msg.content + chunk }
                : msg
            )
          );
        }
      );
    } catch (err) {
      console.error("Chat error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to get AI response. Please try again.",
      );
      setMessages((prev) => prev.filter((msg) => msg.id !== assistantMessageId));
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
    <View style={styles.container}>
      <Stack.Screen options={{ title: "AI Tutor" }} />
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
            { paddingTop: insets.top },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {messages.length === 0 && !isLoading && (
            <View style={styles.emptyState}>
              <Bot color={Colors.black} size={40} strokeWidth={1.5} />
              <Text style={styles.emptyTitle}>AI Tutor</Text>
              <Text style={styles.emptySubtitle}>
                Ask me anything about IELTS preparation
              </Text>
              <View style={styles.suggestions}>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    handleSuggestionPress(
                      "Generate a listening practice for Part 2",
                    )
                  }
                >
                  <Text style={styles.suggestionText}>Listening practice</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    handleSuggestionPress(
                      "Create a personalized study plan for me",
                    )
                  }
                >
                  <Text style={styles.suggestionText}>Study plan</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    handleSuggestionPress(
                      "Give me vocabulary for technology topic",
                    )
                  }
                >
                  <Text style={styles.suggestionText}>Vocabulary tips</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    handleSuggestionPress(
                      "How can I improve my writing Task 2?",
                    )
                  }
                >
                  <Text style={styles.suggestionText}>Writing strategies</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageRow,
                message.role === "user" ? styles.userRow : styles.assistantRow,
              ]}
            >
              <View style={styles.messageIcon}>
                {message.role === "user" ? (
                  <User color={Colors.black} size={16} strokeWidth={1.5} />
                ) : (
                  <Bot color={Colors.black} size={16} strokeWidth={1.5} />
                )}
              </View>
              <View
                style={[
                  styles.messageBubble,
                  message.role === "user"
                    ? styles.userBubble
                    : styles.assistantBubble,
                ]}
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
              </View>
            </View>
          ))}

          {isLoading && (
            <View style={[styles.messageRow, styles.assistantRow]}>
              <View style={styles.messageIcon}>
                <Bot color={Colors.black} size={16} strokeWidth={1.5} />
              </View>
              <View style={[styles.messageBubble, styles.assistantBubble]}>
                <ActivityIndicator size="small" color={Colors.black} />
              </View>
            </View>
          )}
        </ScrollView>

        {error && (
          <View style={styles.errorContainer}>
            <AlertCircle color={Colors.error} size={16} strokeWidth={1.5} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={clearError} style={styles.errorClose}>
              <Text style={styles.errorCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.inputContainer}>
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
                <Send
                  color={input.trim() ? Colors.white : Colors.text.tertiary}
                  size={18}
                  strokeWidth={1.5}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 24,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "400" as const,
    color: Colors.black,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.text.tertiary,
    textAlign: "center",
    marginBottom: 24,
  },
  suggestions: {
    gap: 12,
    width: "100%",
  },
  suggestionChip: {
    backgroundColor: Colors.surface,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  suggestionText: {
    fontSize: 13,
    color: Colors.black,
    fontWeight: "400" as const,
    textAlign: "center",
  },
  messageRow: {
    flexDirection: "row",
    marginBottom: 24,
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
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  messageBubble: {
    maxWidth: "80%",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  userBubble: {
    backgroundColor: Colors.surface,
  },
  assistantBubble: {
    backgroundColor: Colors.gray[100],
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userText: {
    color: Colors.black,
  },
  assistantText: {
    color: Colors.black,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.error + "10",
    borderLeftWidth: 3,
    borderLeftColor: Colors.error,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 24,
    marginBottom: 8,
    gap: 12,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: Colors.error,
  },
  errorClose: {
    padding: 4,
  },
  errorCloseText: {
    fontSize: 16,
    color: Colors.error,
    fontWeight: "600" as const,
  },
  inputContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.black,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 32,
    height: 32,
    backgroundColor: Colors.black,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: {
    backgroundColor: Colors.gray[200],
  },
});
