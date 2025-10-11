export default {
  black: "#000000",
  white: "#FFFFFF",
  gray: {
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#E5E5E5",
    300: "#D4D4D4",
    400: "#A3A3A3",
    500: "#737373",
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717",
  },
  background: "#FFFFFF",
  surface: "#FAFAFA",
  text: {
    primary: "#000000",
    secondary: "#525252",
    tertiary: "#A3A3A3",
  },
  border: "#E5E5E5",
  divider: "#D4D4D4",
  error: "#EF4444",
  success: "#10B981",
  warning: "#F59E0B",
  info: "#3B82F6",

  // 玻璃拟态设计令牌
  glass: {
    background: "rgba(255, 255, 255, 0.7)",
    border: "rgba(255, 255, 255, 0.3)",
    shadow: "rgba(0, 0, 0, 0.1)",
    overlay: "rgba(255, 255, 255, 0.1)",
  },

  // 渐变色
  gradients: {
    primary: ["#667eea", "#764ba2"] as const,
    soft: ["#f093fb", "#f5576c"] as const,
    ocean: ["#4facfe", "#00f2fe"] as const,
    sunset: ["#fa709a", "#fee140"] as const,
    purple: ["#a8edea", "#fed6e3"] as const,
    blue: ["#d299c2", "#fef9d7"] as const,
  },
};
