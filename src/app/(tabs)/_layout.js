import React from "react";
import { Tabs, Redirect } from "expo-router";
import { Icon, colors } from "../../ui";
import { useFitness } from "../../state";
export default function Layout() {
  const { profile } = useFitness();
  if (!profile) return <Redirect href="/setup" />;
  return (
    <Tabs
      id={undefined}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.border,
          height: 80,
          paddingTop: 10,
          paddingBottom: 16,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700" },
      }}
    >
      {[
        ["index", "Train", "barbell-outline"],
        ["library", "Explore", "compass-outline"],
        ["meals", "Fuel", "restaurant-outline"],
        ["progress", "Progress", "stats-chart-outline"],
      ].map(([name, title, icon]) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color }) => <Icon name={icon} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
