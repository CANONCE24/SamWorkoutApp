import { Text } from "../ui";
import React, { useState } from "react";
import { View, TextInput } from "react-native";
import { router } from "expo-router";
import { useFitness } from "../state";
import { defaults, DAYS, meals } from "../plan";
import { Page, Card, Chip, Button, u, colors } from "../ui";
export default function Setup() {
  const { profile, setProfile } = useFitness();
  const [draft, setDraft] = useState(profile || defaults),
    [step, setStep] = useState(0);
  function choices(key, options) {
    return (
      <View style={u.wrap}>
        {options.map((v) => (
          <Chip
            key={v}
            active={draft[key] === v}
            onPress={() => setDraft({ ...draft, [key]: v })}
          >
            {v}
          </Chip>
        ))}
      </View>
    );
  }
  return (
    <Page title="HAKI /" kicker="BUILT AROUND YOU">
      <View style={[u.wrap, { marginVertical: 20 }]}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 3,
              backgroundColor: i <= step ? colors.accent : colors.border,
            }}
          />
        ))}
      </View>
      <Text style={u.tag}>YOUR STARTING POINT / 0{step + 1}</Text>
      <Text style={[u.title, { fontSize: 40, lineHeight: 46 }]}>
        {
          [
            "Make your\nfirst rep count.",
            "Make room\nfor progress.",
            "Train well.\nEat well.",
          ][step]
        }
      </Text>
      <Text style={u.body}>
        {
          [
            "A practical plan. Clear exercise guides. Every set in one place.",
            "Pick the days you can train. Your plan balances lifting with recovery.",
            "Choose familiar foods. We’ll keep the recommendations simple and flexible.",
          ][step]
        }
      </Text>
      {step === 0 && (
        <>
          <Text style={[u.label, { marginTop: 25 }]}>YOUR NAME</Text>
          <TextInput
            accessibilityLabel="Your first name"
            placeholder="What should we call you?"
            placeholderTextColor={colors.muted}
            value={draft.name}
            maxLength={30}
            onChangeText={(name) => setDraft({ ...draft, name })}
            style={u.input}
          />
          <Text style={[u.label, { marginTop: 18 }]}>YOUR GOAL</Text>
          {choices("goal", ["Build strength", "Feel fitter", "Build a habit"])}
          <Text style={[u.label, { marginTop: 18 }]}>GYM EXPERIENCE</Text>
          {choices("level", ["New to the gym", "Some experience"])}
        </>
      )}
      {step === 1 && (
        <>
          <Text style={[u.label, { marginTop: 25 }]}>
            AVAILABLE DAYS · {draft.days.length} SELECTED
          </Text>
          <View style={u.wrap}>
            {DAYS.map((d, i) => (
              <Chip
                key={d}
                active={draft.days.includes(i)}
                onPress={() =>
                  setDraft({
                    ...draft,
                    days: draft.days.includes(i)
                      ? draft.days.filter((n) => n !== i)
                      : [...draft.days, i],
                  })
                }
              >
                {d}
              </Chip>
            ))}
          </View>
          <Text style={[u.label, { marginTop: 25 }]}>
            SESSION BUDGET · MINUTES
          </Text>
          {choices("minutes", [20, 30, 45, 60])}
          <Card>
            <Text style={u.h2}>Recovery is programmed in.</Text>
            <Text style={u.body}>
              Up to three strength days, spaced apart. Extra selected days
              become easy cardio. A session’s time includes warming up, rests,
              and cooling down.
            </Text>
          </Card>
        </>
      )}
      {step === 2 && (
        <>
          <Text style={[u.label, { marginTop: 25 }]}>FOOD PREFERENCE</Text>
          {choices("diet", Object.keys(meals))}
          <Card style={{ marginTop: 18 }}>
            <Text style={u.tag}>YOUR FOUNDATION PLAN</Text>
            <Text style={u.h2}>
              {draft.days.length} days / week · {draft.minutes} min
            </Text>
            <Text style={u.body}>
              {draft.goal} · {draft.level}
            </Text>
          </Card>
          <Text style={u.small}>
            General adult fitness guidance. Start light. Stop for pain or
            dizziness. If you have an injury or a medical restriction, get
            individual guidance before training. Check meal ingredients for
            allergies.
          </Text>
        </>
      )}
      <View style={{ marginTop: 20, gap: 10 }}>
        <Button
          disabled={!draft.days.length}
          onPress={() => {
            if (step < 2) setStep(step + 1);
            else {
              setProfile({ ...draft, name: draft.name.trim() });
              router.replace("/(tabs)");
            }
          }}
        >
          {step === 2 ? "Build my plan" : "Continue"}
        </Button>
        {step > 0 && (
          <Button secondary onPress={() => setStep(step - 1)}>
            Back
          </Button>
        )}
        {profile && (
          <Button secondary onPress={() => router.back()}>
            Cancel changes
          </Button>
        )}
      </View>
    </Page>
  );
}
