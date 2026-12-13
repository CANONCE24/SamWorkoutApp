import { Text } from "../ui";
import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FitnessProvider, useFitness } from "../state";
import { colors, Page, u } from "../ui";

function Routes() {
  const { ready, error } = useFitness();
  if (!ready) return <Page title="HAKI" kicker="YOUR TRAINING COMPANION" />;
  return (
    <>
      <StatusBar style="light" />
      {!!error && (
        <Text
          style={[
            u.small,
            {
              backgroundColor: colors.surface,
              padding: 12,
              color: colors.orange,
            },
          ]}
        >
          {error}
        </Text>
      )}
      <Stack
        id={undefined}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="setup" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="exercise" />
        <Stack.Screen name="workout" />
      </Stack>
    </>
  );
}
export default function Layout() {
  return (
    <FitnessProvider>
      <Routes />
    </FitnessProvider>
  );
}
