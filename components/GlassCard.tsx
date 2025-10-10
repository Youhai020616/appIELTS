import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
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
  tint = 'light',
  borderRadius = 16,
  padding = 16,
}: GlassCardProps) {
  return (
    <View style={[styles.container, style]}>
      {/* 渐变边框效果 */}
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.4)', 'rgba(255, 255, 255, 0.1)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.gradientBorder,
          { borderRadius: borderRadius + 1 },
        ]}
      />

      {/* 毛玻璃效果 */}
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
        {/* 半透明背景叠加 */}
        <View
          style={[
            styles.overlay,
            {
              borderRadius,
            },
          ]}
        />

        {/* 内容 */}
        <View style={styles.content}>{children}</View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  gradientBorder: {
    position: 'absolute',
    top: -1,
    left: -1,
    right: -1,
    bottom: -1,
    zIndex: 0,
  },
  blurContainer: {
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    position: 'relative',
    zIndex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  content: {
    zIndex: 2,
  },
});
