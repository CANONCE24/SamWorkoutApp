import { Text } from "../../ui";
import React from "react";
import { View, Pressable, Alert, Platform } from "react-native";
import { router } from "expo-router";
import { useFitness } from "../../state";
import { localDate, DAYS } from "../../plan";
import ProgressPhotos from "../../ProgressPhotos";
import { Page, Card, Heading, Button, Icon, u, colors } from "../../ui";
export default function Progress() {
  const { profile, history, setHistory } = useFitness();
  if (!profile) return null;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const counts = DAYS.map((_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return history.filter((h) => h.date === localDate(d)).length;
  });
  const totalSets = history.reduce((n, h) => n + (h.logs?.length || 0), 0);
  function remove(id) {
    const del = () => setHistory((h) => h.filter((x) => x.id !== id));
    if (Platform.OS === "web") {
      if (window.confirm("Delete this workout log?")) del();
    } else
      Alert.alert("Delete workout?", "This cannot be undone.", [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: del },
      ]);
  }
  return (
    <Page title="Built, rep by rep." kicker="YOUR TRAINING HISTORY">
      <Text style={u.body}>A record of the work you actually put in.</Text>
      <View style={u.row}>
        <Card style={{ flex: 1 }}>
          <Text style={u.label}>SESSIONS</Text>
          <Text style={u.big}>{history.length}</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={u.label}>SETS LOGGED</Text>
          <Text style={u.big}>{totalSets}</Text>
        </Card>
      </View>
      <Card>
        <View style={u.row}>
          <Text style={u.h2}>This week</Text>
          <Text style={u.tag}>
            {counts.reduce((a, b) => a + b, 0)} SESSIONS
          </Text>
        </View>
        <View
          style={[
            u.row,
            { alignItems: "flex-end", height: 115, marginTop: 15 },
          ]}
        >
          {DAYS.map((d, i) => (
            <View key={d} style={{ flex: 1, alignItems: "center", gap: 10 }}>
              <View
                style={{
                  height: Math.max(
                    6,
                    (counts[i] / Math.max(1, ...counts)) * 80,
                  ),
                  width: "70%",
                  borderRadius: 5,
                  backgroundColor: counts[i] ? colors.accent : colors.border,
                }}
              />
              <Text style={u.small}>{d[0]}</Text>
            </View>
          ))}
        </View>
      </Card>
      <ProgressPhotos />
      <Heading>Workout journal</Heading>
      {!history.length ? (
        <Card>
          <Icon name="barbell-outline" size={40} color={colors.accent} />
          <Text style={u.h2}>Your first session belongs here.</Text>
          <Text style={u.body}>
            Log sets in a workout and save your session. Your weights and reps
            will be waiting next time.
          </Text>
          <Button onPress={() => router.replace("/(tabs)")}>
            Go to training
          </Button>
        </Card>
      ) : (
        history.map((h) => (
          <Card key={h.id}>
            <View style={u.row}>
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={u.tag}>
                  {h.date} / {h.type.toUpperCase()}
                </Text>
                <Text style={u.h2}>{h.title}</Text>
                <Text style={u.small}>
                  {h.logs
                    ? `${h.logs.length} sets · ${Math.round((h.duration || 0) / 60)} minutes`
                    : "Completed session · legacy entry"}
                </Text>
              </View>
              <Pressable
                accessibilityLabel={`Delete workout ${h.id}`}
                onPress={() => remove(h.id)}
                style={u.circle}
              >
                <Icon name="trash-outline" size={18} color={colors.muted} />
              </Pressable>
            </View>
            {h.logs?.length > 0 && (
              <Text style={u.body}>
                {h.logs
                  .filter((l) => l.done)
                  .reduce((n, l) => n + Number(l.reps || 0), 0)}{" "}
                total reps ·{" "}
                {Math.round(
                  h.logs.reduce(
                    (n, l) => n + Number(l.kg || 0) * Number(l.reps || 0),
                    0,
                  ),
                )}{" "}
                kg external volume
              </Text>
            )}
          </Card>
        ))
      )}
      <Button secondary onPress={() => router.push("/setup")}>
        Edit my plan
      </Button>
      <Text style={u.small}>
        Saved on this device. External volume counts entered weights × reps;
        bodyweight sets have no external load. Previous app history is
        preserved.
      </Text>
    </Page>
  );
}
