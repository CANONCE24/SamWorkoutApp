import { Text } from "../ui";
import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  Image,
  Alert,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useFitness } from "../state";
import { findExercise, photos } from "../catalog";
import { localDate } from "../plan";
import { Page, Card, Button, Heading, Icon, u, colors } from "../ui";
export default function Workout() {
  const { active, setActive, history, setHistory } = useFitness(),
    [now, setNow] = useState(Date.now()),
    [error, setError] = useState("");
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!active)
    return (
      <Page title="Ready when you are.">
        <Button onPress={() => router.replace("/(tabs)")}>
          Back to training
        </Button>
      </Page>
    );
  const done = active.logs.filter((l) => l.done).length,
    remaining = Math.max(0, Math.ceil(((active.restUntil || 0) - now) / 1000));
  const elapsed = Math.max(0, Math.floor((now - active.startedAt) / 1000));
  function update(index, patch) {
    setActive((a) => ({
      ...a,
      logs: a.logs.map((l, i) => (i === index ? { ...l, ...patch } : l)),
    }));
  }
  function toggle(index) {
    const l = active.logs[index];
    if (
      !l.done &&
      (!/^\d+$/.test(l.reps) ||
        Number(l.reps) < 1 ||
        Number(l.reps) > 100 ||
        (l.kg !== "" &&
          (!/^\d+(\.\d{1,2})?$/.test(l.kg) || Number(l.kg) > 1000)))
    ) {
      setError(
        "Enter 1–100 reps and a valid weight in kg, or leave weight blank for bodyweight.",
      );
      return;
    }
    setError("");
    setActive((a) => ({
      ...a,
      restUntil: l.done ? null : Date.now() + 90000,
      logs: a.logs.map((v, i) => (i === index ? { ...v, done: !v.done } : v)),
    }));
  }
  function finish() {
    setHistory((h) => [
      {
        id: Date.now(),
        date: localDate(),
        title: active.title,
        type: active.type,
        duration: elapsed,
        logs: active.logs.filter((l) => l.done),
      },
      ...h,
    ]);
    setActive(null);
    router.replace("/(tabs)/progress");
  }
  function discard() {
    const clear = () => {
      setActive(null);
      router.replace("/(tabs)");
    };
    if (Platform.OS === "web") {
      if (window.confirm("Discard this unfinished workout?")) clear();
    } else
      Alert.alert(
        "Discard workout?",
        "Completed sets in this unfinished session will be removed.",
        [
          { text: "Keep training", style: "cancel" },
          { text: "Discard", style: "destructive", onPress: clear },
        ],
      );
  }
  return (
    <Page
      kicker="LIVE SESSION"
      title={active.title}
      action={
        <Pressable
          accessibilityLabel="Minimize workout"
          onPress={() => router.replace("/(tabs)")}
          style={u.circle}
        >
          <Icon name="chevron-down" />
        </Pressable>
      }
    >
      <View style={u.row}>
        <Card style={{ flex: 1 }}>
          <Text style={u.label}>ELAPSED</Text>
          <Text style={u.big}>
            {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")}
          </Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={u.label}>SETS LOGGED</Text>
          <Text style={u.big}>
            {done}
            <Text style={{ fontSize: 16, color: colors.muted }}>
              {" "}
              / {active.logs.length}
            </Text>
          </Text>
        </Card>
      </View>
      {remaining > 0 && (
        <Card style={{ borderColor: colors.accent }}>
          <View style={u.row}>
            <View>
              <Text style={u.tag}>REST BEFORE YOUR NEXT SET</Text>
              <Text style={u.big}>
                {Math.floor(remaining / 60)}:
                {String(remaining % 60).padStart(2, "0")}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setActive((a) => ({ ...a, restUntil: null }))}
            >
              <Text style={u.link}>Skip rest →</Text>
            </Pressable>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              setActive((a) => ({ ...a, restUntil: a.restUntil + 30000 }))
            }
          >
            <Text style={u.small}>+ Add 30 seconds</Text>
          </Pressable>
        </Card>
      )}
      <Text style={u.body}>
        {active.type === "Strength"
          ? "Warm up for 5 minutes. Choose a light load and keep 2–3 reps in reserve. Log what you actually perform."
          : "Start with 5 easy minutes, move at a conversational pace, and finish with 3 slow minutes."}
      </Text>
      {!!error && (
        <Text accessibilityRole="alert" style={{ color: colors.orange }}>
          {error}
        </Text>
      )}
      {active.exercises.map((base) => {
        const e = findExercise(base.id),
          previous = history.find((h) =>
            h.logs?.some((l) => l.exerciseId === e.id),
          );
        return (
          <Card key={e.id} style={{ padding: 16 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Form guide for ${e.name}`}
              onPress={() =>
                router.push({ pathname: "/exercise", params: { id: e.id } })
              }
              style={u.row}
            >
              <Image
                source={photos[e.sourceId][0]}
                style={u.thumbnail}
                resizeMode="contain"
              />
              <View style={{ flex: 1, gap: 7 }}>
                <Text style={[u.h2, { fontSize: 17 }]}>{e.name}</Text>
                <Text style={u.link}>View form guide ↗</Text>
                <Text style={u.small}>Target {base.reps}</Text>
              </View>
            </Pressable>
            <View style={u.divider} />
            <View style={u.row}>
              <Text style={[u.label, { width: 30 }]}>SET</Text>
              <Text style={[u.label, { flex: 1 }]}>LAST</Text>
              <Text style={[u.label, { width: 55 }]}>KG</Text>
              <Text style={[u.label, { width: 55 }]}>REPS</Text>
              <Text style={[u.label, { width: 36 }]}>✓</Text>
            </View>
            {active.logs.map((l, i) => {
              if (l.exerciseId !== e.id) return null;
              const prev = previous?.logs.find(
                (p) => p.exerciseId === e.id && p.set === l.set,
              );
              return (
                <View key={i} style={[u.row, { gap: 8 }]}>
                  <Text
                    style={{ width: 30, color: colors.text, fontWeight: "800" }}
                  >
                    {l.set}
                  </Text>
                  <Text style={[u.small, { flex: 1 }]}>
                    {prev ? `${prev.kg || "BW"} × ${prev.reps}` : "—"}
                  </Text>
                  <TextInput
                    accessibilityLabel={`${e.name} set ${l.set} weight`}
                    keyboardType="decimal-pad"
                    placeholder="BW"
                    placeholderTextColor={colors.muted}
                    value={l.kg}
                    editable={!l.done}
                    onChangeText={(kg) => update(i, { kg })}
                    style={[
                      u.input,
                      {
                        width: 55,
                        padding: 9,
                        textAlign: "center",
                        fontSize: 14,
                      },
                    ]}
                  />
                  <TextInput
                    accessibilityLabel={`${e.name} set ${l.set} reps`}
                    keyboardType="number-pad"
                    placeholder="10"
                    placeholderTextColor={colors.muted}
                    value={l.reps}
                    editable={!l.done}
                    onChangeText={(reps) => update(i, { reps })}
                    style={[
                      u.input,
                      {
                        width: 55,
                        padding: 9,
                        textAlign: "center",
                        fontSize: 14,
                      },
                    ]}
                  />
                  <Pressable
                    accessibilityRole="checkbox"
                    accessibilityLabel={`${e.name} set ${l.set} complete`}
                    accessibilityState={{ checked: l.done }}
                    onPress={() => toggle(i)}
                    style={{
                      height: 40,
                      width: 36,
                      borderRadius: 10,
                      backgroundColor: l.done ? colors.accent : colors.raised,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Icon
                      name="checkmark"
                      size={20}
                      color={l.done ? colors.black : colors.muted}
                    />
                  </Pressable>
                </View>
              );
            })}
          </Card>
        );
      })}
      {active.type === "Cardio" && (
        <Card>
          <Text style={u.h2}>{active.minutes}-minute movement goal</Text>
          <Text style={u.body}>
            Walk, cycle, or use the elliptical. Take breaks when you need them.
            Save only after you have finished your session.
          </Text>
        </Card>
      )}
      <Text style={u.small}>
        Session saves automatically on this device, including when minimized.
        Rest is a guide; take longer if needed.
      </Text>
      <Button disabled={active.type === "Strength" && !done} onPress={finish}>
        {active.type === "Strength"
          ? `Finish & save ${done} sets`
          : "Finish & save session"}
      </Button>
      <Text style={u.small}>
        Finish with 3 easy minutes. Only checked sets will be recorded.
      </Text>
      <Button secondary onPress={discard}>
        Discard workout
      </Button>
    </Page>
  );
}
