import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { Send, Bot, User } from 'lucide-react-native';
import { useRorkAgent } from '@rork/toolkit-sdk';
import Colors from '@/constants/colors';

export default function TutorScreen() {
  const [input, setInput] = useState<string>('');
  const insets = useSafeAreaInsets();

  const { messages, sendMessage } = useRorkAgent({
    tools: {},
  });

  const handleSend = async () => {
    if (!input.trim()) return;
    const message = input.trim();
    setInput('');
    await sendMessage(message);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'AI Tutor' }} />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          style={styles.messagesContainer}
          contentContainerStyle={[styles.messagesContent, { paddingTop: insets.top }]}
          showsVerticalScrollIndicator={false}
        >
          {messages.length === 0 && (
            <View style={styles.emptyState}>
              <Bot color={Colors.black} size={40} strokeWidth={1.5} />
              <Text style={styles.emptyTitle}>AI Tutor</Text>
              <Text style={styles.emptySubtitle}>
                Ask about IELTS preparation
              </Text>
              <View style={styles.suggestions}>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    setInput('Generate a listening practice for Part 2')
                  }
                >
                  <Text style={styles.suggestionText}>
                    Listening practice
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    setInput('Create a study plan for me')
                  }
                >
                  <Text style={styles.suggestionText}>Study plan</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.suggestionChip}
                  onPress={() =>
                    setInput('Give me vocabulary for technology topic')
                  }
                >
                  <Text style={styles.suggestionText}>Vocabulary</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageRow,
                message.role === 'user' ? styles.userRow : styles.assistantRow,
              ]}
            >
              <View style={styles.messageIcon}>
                {message.role === 'user' ? (
                  <User color={Colors.black} size={16} strokeWidth={1.5} />
                ) : (
                  <Bot color={Colors.black} size={16} strokeWidth={1.5} />
                )}
              </View>
              <View
                style={[
                  styles.messageBubble,
                  message.role === 'user'
                    ? styles.userBubble
                    : styles.assistantBubble,
                ]}
              >
                {message.parts.map((part, index) => {
                  if (part.type === 'text') {
                    return (
                      <Text
                        key={`${message.id}-${index}`}
                        style={[
                          styles.messageText,
                          message.role === 'user'
                            ? styles.userText
                            : styles.assistantText,
                        ]}
                      >
                        {part.text}
                      </Text>
                    );
                  }
                  return null;
                })}
              </View>
            </View>
          ))}
        </ScrollView>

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
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                !input.trim() && styles.sendButtonDisabled,
              ]}
              onPress={handleSend}
              disabled={!input.trim()}
            >
              <Send
                color={input.trim() ? Colors.white : Colors.text.tertiary}
                size={18}
                strokeWidth={1.5}
              />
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '400' as const,
    color: Colors.black,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.text.tertiary,
    textAlign: 'center',
    marginBottom: 24,
  },
  suggestions: {
    gap: 1,
    width: '100%',
  },
  suggestionChip: {
    backgroundColor: Colors.surface,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  suggestionText: {
    fontSize: 13,
    color: Colors.black,
    fontWeight: '400' as const,
    textAlign: 'center',
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-start',
    gap: 12,
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  assistantRow: {
    justifyContent: 'flex-start',
  },
  messageIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  userBubble: {
    backgroundColor: Colors.surface,
  },
  assistantBubble: {
    backgroundColor: Colors.white,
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
  inputContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.surface,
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.gray[200],
  },
});
