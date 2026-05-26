import { Tabs } from "expo-router";
import { useColorScheme, View, Text, StyleSheet } from "react-native";
import { Colors } from "@/lib/theme";
import { useAppStore } from "@/lib/store";

function TabIcon({ emoji, label, focused, isDark }: { emoji: string; label: string; focused: boolean; isDark: boolean }) {
  return (
    <View style={[styles.tabItem, focused && styles.tabItemFocused]}>
      <Text style={styles.tabEmoji}>{emoji}</Text>
      <Text style={[
        styles.tabLabel,
        { color: focused ? Colors.saffron : (isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight) }
      ]}>
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { user } = useAppStore();

  const bg = isDark ? Colors.tabBarDark : Colors.tabBarLight;
  const border = isDark ? Colors.borderDark : Colors.borderLight;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: bg,
          borderTopColor: border,
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 12,
          paddingTop: 8,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="📰" label="Feed" focused={focused} isDark={isDark} />,
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="📊" label="Dashboard" focused={focused} isDark={isDark} />,
        }}
      />
      <Tabs.Screen
        name="society"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏘️" label="Society" focused={focused} isDark={isDark} />,
        }}
      />
      <Tabs.Screen
        name="complaints"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="📋" label="Complaints" focused={focused} isDark={isDark} />,
        }}
      />
      <Tabs.Screen
        name="finance"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="💰" label="Finance" focused={focused} isDark={isDark} />,
        }}
      />
      <Tabs.Screen
        name="secretary"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="⚙️" label="Secretary" focused={focused} isDark={isDark} />,
          href: user?.role === "secretary" || user?.role === "chairman" || !user ? "/(tabs)/secretary" : null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tabItemFocused: {
    backgroundColor: "rgba(232, 88, 26, 0.1)",
  },
  tabEmoji: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
  },
});
