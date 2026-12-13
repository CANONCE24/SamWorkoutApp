import { Text } from "../ui";
import React from "react";
import { View, Pressable, Linking } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { findExercise } from "../catalog";
import { useFitness } from "../state";
import Demo from "../Demo";
import { Page, Heading, Card, Icon, u, colors } from "../ui";
export default function Exercise() {
  const { id } = useLocalSearchParams();
  const e = findExercise(id);
  const { history } = useFitness();
  const previous = history.find((h) =>
    h.logs?.some((l) => l.exerciseId === e.id && l.done),
  );
  return (
    <Page
      kicker="EXERCISE / HOW TO"
      title={e.name}
      action={
        <Pressable
          accessibilityLabel="Back"
          style={u.circle}
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace("/(tabs)/library")
          }
        >
          <Icon name="close" />
        </Pressable>
      }
    >
      <Text style={u.body}>
        {e.muscle} · {e.equipment}
      </Text>
      <Demo exercise={e} />
      <View style={u.row}>
        <Card style={{ flex: 1 }}>
          <Text style={u.label}>TEMPO</Text>
          <Text style={u.body}>{e.tempo}</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={u.label}>STARTING LOAD</Text>
          <Text style={u.body}>{e.load}</Text>
        </Card>
      </View>
      <Heading>01 / Set up</Heading>
      <Text style={u.body}>{e.setup}</Text>
      <Heading>02 / Perform the movement</Heading>
      {e.cues.map((cue, i) => (
        <View
          key={i}
          style={[u.row, { alignItems: "flex-start", paddingVertical: 8 }]}
        >
          <Text style={[u.tag, { paddingTop: 4 }]}>
            {String(i + 1).padStart(2, "0")}
          </Text>
          <Text style={[u.body, { flex: 1 }]}>{cue}</Text>
        </View>
      ))}
      <Card>
        <Text style={u.tag}>BREATHE THROUGH THE REP</Text>
        <Text style={u.body}>{e.breath}</Text>
      </Card>
      <Heading>03 / Form check</Heading>
      <Card style={{ borderColor: "#5c4735" }}>
        <View style={u.row}>
          <Icon name="alert-circle-outline" color={colors.orange} />
          <Text style={[u.h2, { flex: 1 }]}>Avoid this</Text>
        </View>
        <Text style={u.body}>{e.avoid}</Text>
      </Card>
      <Card>
        <Text style={u.h2}>Make it more accessible</Text>
        <Text style={u.body}>{e.easier}</Text>
      </Card>
      {previous && (
        <Card>
          <Text style={u.tag}>YOUR LAST SESSION / {previous.date}</Text>
          <Text style={u.body}>
            {previous.logs
              .filter((l) => l.exerciseId === e.id && l.done)
              .map(
                (l) => `${l.kg || "BW"} ${l.kg ? "kg ×" : "×"} ${l.reps} reps`,
              )
              .join("\n")}
          </Text>
        </Card>
      )}
      <Text style={u.small}>
        Use a comfortable, controlled range. Stop for pain. A photo guide cannot
        check your form; ask gym staff to help with equipment setup.
      </Text>
      <Pressable
        onPress={() =>
          Linking.openURL("https://github.com/yuhonas/free-exercise-db")
        }
      >
        <Text style={u.link}>
          Photos & movement reference: Free Exercise DB ↗
        </Text>
      </Pressable>
    </Page>
  );
}
