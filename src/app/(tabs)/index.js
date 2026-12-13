import { Text } from "../../ui";
import React, { useState } from "react";
import { View, Pressable, Image } from "react-native";
import { router } from "expo-router";
import { useFitness } from "../../state";
import { makePlan } from "../../plan";
import { findExercise, photos } from "../../catalog";
import { Page, Card, Button, Heading, Icon, u, colors } from "../../ui";
export default function Train() {
  const { profile, history, active, setActive } = useFitness();
  const [day, setDay] = useState((new Date().getDay() + 6) % 7);
  if (!profile) return null;
  const plan = makePlan(profile),
    workout = plan[day];
  const first = workout.exercises[0]
    ? findExercise(workout.exercises[0].id)
    : findExercise("squat");
  function start() {
    if (!active)
      setActive({
        ...workout,
        startedAt: Date.now(),
        restUntil: null,
        logs: workout.exercises.flatMap((e) =>
          Array.from({ length: workout.sets }, (_, i) => ({
            exerciseId: e.id,
            set: i + 1,
            kg: "",
            reps: "",
            done: false,
          })),
        ),
      });
    router.push("/workout");
  }
  return (
    <Page
      kicker="HAKI / TRAINING CLUB"
      title={
        profile.name ? `Let’s work, ${profile.name}.` : "Your next chapter."
      }
      action={
        <Pressable
          accessibilityLabel="Edit your plan"
          onPress={() => router.push("/setup")}
          style={u.circle}
        >
          <Icon name="options-outline" />
        </Pressable>
      }
    >
      <Text style={u.body}>A stronger you starts with the next set.</Text>
      <Card>
        <Text style={u.tag}>YOUR GYM SPLIT</Text>
        {plan.filter((d) => d.type === "Strength").map((d, i) => (
          <Text key={d.day} style={u.body}>Day {i + 1} / {d.day}: {d.title}</Text>
        ))}
        <Text style={u.small}>Use machines, cables and dumbbells with controlled reps. Recovery follows two consecutive lifting days; extra selected days use easy gym cardio. If a muscle still feels sore, take another recovery day.</Text>
      </Card>
      <View style={[u.row, { marginTop: 12, marginBottom: 8 }]}>
        {plan.map((d, i) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${d.day}, ${d.type}`}
            accessibilityState={{ selected: day === i }}
            key={d.day}
            onPress={() => setDay(i)}
            style={{
              flex: 1,
              paddingVertical: 14,
              borderRadius: 14,
              alignItems: "center",
              gap: 11,
              backgroundColor: day === i ? colors.accent : colors.surface,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: "700",
                color: day === i ? colors.black : colors.muted,
              }}
            >
              {d.day}
            </Text>
            <Icon
              size={16}
              color={
                day === i
                  ? colors.black
                  : d.type === "Rest"
                    ? colors.muted
                    : colors.accent
              }
              name={
                d.type === "Strength"
                  ? "barbell"
                  : d.type === "Cardio"
                    ? "walk"
                    : "moon-outline"
              }
            />
          </Pressable>
        ))}
      </View>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <View
          style={{
            height: 190,
            backgroundColor: "#e8ebe6",
            overflow: "hidden",
          }}
        >
          <Image
            source={photos[first.sourceId][0]}
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "100%",
              height: 190,
            }}
            resizeMode="cover"
          />
          <View
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.5)",
            }}
          />
          <View
            style={{
              position: "absolute",
              left: 20,
              top: 20,
              backgroundColor: colors.bg,
              padding: 10,
              borderRadius: 7,
            }}
          >
            <Text style={u.tag}>FOUNDATION / 01</Text>
          </View>
          <View style={{ position: "absolute", left: 20, bottom: 18 }}>
            <Text
              style={{
                fontSize: 38,
                fontWeight: "900",
                lineHeight: 40,
                letterSpacing: -2,
                color: "#ffffff",
              }}
            >
              SHOW UP.{"\n"}GET STRONG.
            </Text>
          </View>
        </View>
        <View style={{ padding: 20, gap: 14 }}>
          <View style={u.row}>
            <Text style={u.tag}>
              {workout.day.toUpperCase()} / {workout.type.toUpperCase()}
            </Text>
            <Icon name="arrow-forward" color={colors.accent} />
          </View>
          <Text style={[u.title, { fontSize: 28 }]}>{workout.title}</Text>
          <Text style={u.body}>
            {workout.type === "Strength"
              ? `${workout.exercises.length} exercises  ·  ${workout.sets} sets each  ·  ~${workout.minutes} min`
              : workout.type === "Rest"
                ? "Recover today. Come back ready."
                : `${workout.minutes} minutes of comfortable movement.`}
          </Text>
          {(active || workout.type !== "Rest") && (
            <Button icon={active ? "play" : "arrow-forward"} onPress={start}>
              {active ? "Resume workout" : "Start workout"}
            </Button>
          )}
        </View>
      </Card>
      <View style={u.row}>
        <Card style={{ flex: 1 }}>
          <Text style={u.big}>
            {history.length.toString().padStart(2, "0")}
          </Text>
          <Text style={u.small}>Sessions logged</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={u.big}>
            {profile.days.length}
            <Text style={{ fontSize: 16, color: colors.muted }}> / week</Text>
          </Text>
          <Text style={u.small}>Your commitment</Text>
        </Card>
      </View>
      <Heading
        right={
          <Text style={u.small}>
            {workout.type === "Strength" ? "Tap for form guide" : ""}
          </Text>
        }
      >
        {workout.type === "Strength" ? "Your session" : "Your focus today"}
      </Heading>
      {workout.type === "Strength" ? (
        <>
          <View
            style={[
              u.row,
              { padding: 15, borderRadius: 12, backgroundColor: colors.raised },
            ]}
          >
            <Icon name="flame-outline" color={colors.orange} />
            <View style={{ flex: 1 }}>
              <Text style={u.h2}>Warm up · 5 minutes</Text>
              <Text style={u.small}>Easy walk + gentle joint movements</Text>
            </View>
          </View>
          {workout.exercises.map((base, i) => {
            const e = findExercise(base.id);
            return (
              <Pressable
                accessibilityRole="button"
                key={e.id}
                onPress={() =>
                  router.push({ pathname: "/exercise", params: { id: e.id } })
                }
                style={u.listRow}
              >
                <Image
                  source={photos[e.sourceId][0]}
                  style={u.thumbnail}
                  resizeMode="contain"
                />
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={u.label}>
                    0{i + 1} / {e.muscle.toUpperCase()}
                  </Text>
                  <Text style={[u.h2, { fontSize: 16 }]}>{e.name}</Text>
                  <Text style={u.small}>
                    {workout.sets} sets × {base.reps} · 60–90s rest
                  </Text>
                </View>
                <Icon name="chevron-forward" size={18} color={colors.muted} />
              </Pressable>
            );
          })}
          <Text style={[u.small, { marginTop: 10 }]}>
            Cool down with 3 easy minutes. Session length is an estimate; take
            extra rest when needed.
          </Text>
        </>
      ) : (
        <Card>
          <Icon
            name={workout.type === "Rest" ? "moon-outline" : "walk-outline"}
            color={colors.accent}
            size={32}
          />
          <Text style={u.body}>
            {workout.type === "Rest"
              ? "Light walking is optional. Eat regular meals, sleep well, and let your muscles recover."
              : "Choose walking, cycling, or an elliptical. Keep a pace where you can speak in full sentences. Start and finish slowly."}
          </Text>
        </Card>
      )}
      <Card style={{ marginTop: 15 }}>
        <Text style={u.tag}>COACH’S NOTE</Text>
        <Text style={u.h2}>
          {profile.goal === "Build strength"
            ? "Earn the next weight."
            : profile.goal === "Feel fitter"
              ? "Build your engine gradually."
              : "Consistency beats intensity."}
        </Text>
        <Text style={u.body}>
          {profile.goal === "Build strength"
            ? "When you can complete every set at the top of the rep range with good form for two sessions, try the smallest weight increase."
            : profile.goal === "Feel fitter"
              ? "Add comfortable walking on free days as your energy allows. Your first weeks are about finding a sustainable pace."
              : "A session you can repeat is better than one that leaves you dreading the next. Keep your appointment with yourself."}
        </Text>
      </Card>
    </Page>
  );
}
