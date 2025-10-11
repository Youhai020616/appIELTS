import { Tabs } from "expo-router";
import { Home, BookOpen, MessageCircle, TrendingUp, User } from "lucide-react-native";
import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Platform } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

import Colors from "@/constants/colors";

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const tabWidth = 100 / state.routes.length;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: state.index,
      useNativeDriver: true,
      damping: 20,
      stiffness: 150,
    }).start();
  }, [state.index]);

  const icons: Record<string, React.ComponentType<any>> = {
    index: Home,
    practice: BookOpen,
    tutor: MessageCircle,
    progress: TrendingUp,
    profile: User,
  };

  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.tabBar}>
        <Animated.View
          style={[
            styles.indicator,
            {
              width: `${tabWidth}%`,
              transform: [
                {
                  translateX: slideAnim.interpolate({
                    inputRange: [0, state.routes.length - 1],
                    outputRange: [0, (state.routes.length - 1) * (100 / state.routes.length)],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.indicatorBar} />
        </Animated.View>

        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.title || route.name;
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
            <View key={route.key} style={styles.tabButton} onTouchEnd={onPress}>
              <View style={styles.tabContent}>
                {Icon && (
                  <Icon
                    color={isFocused ? Colors.black : Colors.gray[400]}
                    size={24}
                    strokeWidth={isFocused ? 2 : 1.5}
                  />
                )}
              </View>
            </View>
          );
        })}
      </View>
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
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  tabBar: {
    flexDirection: "row",
    height: 60,
    position: "relative",
  },
  indicator: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 4,
  },
  indicatorBar: {
    width: "90%",
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.black,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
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
