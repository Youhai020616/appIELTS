import { Tabs } from "expo-router";
import {
  Home,
  BookOpen,
  MessageCircle,
  TrendingUp,
  User,
} from "lucide-react-native";
import React, { useEffect, useMemo, useRef } from "react";
import {
  View,
  StyleSheet,
  Animated,
  Platform,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [containerWidth, setContainerWidth] = React.useState(0);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: state.index,
      duration: 320,
      easing: (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
      useNativeDriver: true,
    }).start();
  }, [state.index, slideAnim]);

  const icons: Record<string, React.ComponentType<any>> = {
    index: Home,
    practice: BookOpen,
    tutor: MessageCircle,
    progress: TrendingUp,
    profile: User,
  };

  const containerHeight = useMemo<number>(() => {
    const base = 84;
    return base + (insets.bottom ?? 0);
  }, [insets.bottom]);

  const FrostedBackground = useMemo(() => {
    const WebBlurComponent = ({ children }: { children: React.ReactNode }) => {
      const webBlur = Platform.OS === "web" ? ({ backdropFilter: "blur(24px)" } as any) : undefined;
      return (
        <View
          style={[
            styles.fallbackBlur,
            isDark ? styles.fallbackBlurDark : styles.fallbackBlurLight,
            { height: containerHeight },
            webBlur,
          ]}
        >
          {children}
        </View>
      );
    };
    WebBlurComponent.displayName = 'WebBlurComponent';

    const NativeBlurComponent = ({ children }: { children: React.ReactNode }) => (
      <BlurView
        intensity={28}
        tint={isDark ? "dark" : "light"}
        style={[styles.blurView, isDark ? styles.blurViewDark : styles.blurViewLight, { height: containerHeight }]}
      >
        {children}
      </BlurView>
    );
    NativeBlurComponent.displayName = 'NativeBlurComponent';

    return Platform.OS === "web" ? WebBlurComponent : NativeBlurComponent;
  }, [containerHeight, isDark]);

  return (
    <View style={[styles.tabBarContainer]} testID="tabbar-container">
      <FrostedBackground>
        <View style={[styles.topDivider, isDark ? styles.topDividerDark : styles.topDividerLight]} />
        <View 
          style={[styles.tabBar]}
          onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        >
          {containerWidth > 0 && (
            <Animated.View
              style={[
                styles.indicator,
                isDark ? styles.indicatorDark : styles.indicatorLight,
                {
                  width: containerWidth / state.routes.length,
                  transform: [
                    {
                      translateX: slideAnim.interpolate({
                        inputRange: [0, state.routes.length - 1],
                        outputRange: [
                          0,
                          (state.routes.length - 1) * (containerWidth / state.routes.length),
                        ],
                      }),
                    },
                  ],
                },
              ]}
            >
              <View style={styles.indicatorBar} />
            </Animated.View>
          )}

          {state.routes.map((route: any, index: number) => {
            const isFocused = state.index === index;
            const Icon = icons[route.name];

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TouchableOpacity
                key={route.key}
                style={styles.tabButton}
                onPress={onPress}
                activeOpacity={0.7}
                testID={`tab-btn-${route.name}`}
              >
                <View style={styles.tabContent}>
                  {Icon && (
                    <Icon
                      color={isFocused ? (isDark ? Colors.white : Colors.black) : Colors.gray[400]}
                      size={26}
                      strokeWidth={isFocused ? 2.4 : 1.8}
                      fill={isFocused ? (isDark ? Colors.white : Colors.black) : "transparent"}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{ height: insets.bottom }} />
      </FrostedBackground>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="practice" options={{ title: "Practice" }} />
      <Tabs.Screen name="tutor" options={{ title: "AI Tutor" }} />
      <Tabs.Screen name="progress" options={{ title: "Progress" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    backgroundColor: "transparent",
  },
  blurView: {
    borderTopWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 16,
      },
      default: {},
    }),
  },
  blurViewLight: {
    backgroundColor: "rgba(255,255,255,0.78)",
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  blurViewDark: {
    backgroundColor: "rgba(0,0,0,0.32)",
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  fallbackBlur: {
    borderTopWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 16,
      },
      default: {},
    }),
  },
  fallbackBlurLight: {
    backgroundColor: "rgba(255,255,255,0.8)",
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  fallbackBlurDark: {
    backgroundColor: "rgba(0,0,0,0.32)",
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  topDivider: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    zIndex: 1,
  },
  topDividerLight: {
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  topDividerDark: {
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  tabBar: {
    flexDirection: "row",
    height: 84,
    position: "relative",
    paddingBottom: 8,
  },
  indicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 10,
  },
  indicatorBar: {
    width: "90%",
    height: 3,
    borderRadius: 999,
    backgroundColor: Colors.black,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
  indicatorLight: {},
  indicatorDark: {},
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabContent: {
    alignItems: "center",
    justifyContent: "center",
  },
});
