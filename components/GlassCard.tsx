import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { BlurView } from "expo-blur";
import Colors from "@/constants/colors";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  intensity?: number;
  tint?: "light" | "dark" | "default";
  borderRadius?: number;
  padding?: number;
}

/**
 * 玻璃拟态卡片组件
 * 提供毛玻璃效果、渐变边框和半透明背景
 */
export default function GlassCard({
  children,
  style,
  intensity = 20,
  tint = "light",
  borderRadius = 16,
  padding = 16,
}: GlassCardProps) {
  return (
    <View style={[styles.container, style]}>
      <BlurView
        intensity={intensity}
        tint={tint}
        style={[
          styles.blurContainer,
          {
            borderRadius,
            padding,
          },
        ]}
      >
        <View
          style={[
            styles.overlay,
            {
              borderRadius,
            },
          ]}
        />
        <View style={styles.content}>{children}</View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  blurContainer: {
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderWidth: 1,
    borderColor: Colors.gray[200],
    position: "relative",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  content: {
    zIndex: 2,
  },
});
