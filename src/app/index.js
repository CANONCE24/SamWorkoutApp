import React from "react";
import { Redirect } from "expo-router";
import { useFitness } from "../state";
export default function Index() {
  const { profile } = useFitness();
  return <Redirect href={profile ? "/(tabs)" : "/setup"} />;
}
