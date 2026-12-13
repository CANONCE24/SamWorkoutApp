import React, { useState } from "react";
import { View, Image } from "react-native";
import { Text, Card, Heading, Button, Chip, u, colors } from "./ui";
import { Field } from "./MealTracker";
import { useFitness } from "./state";
import { localDate } from "./plan";
import { pickPhoto, savePhoto, deletePhoto } from "./photoStorage";

export function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T12:00:00`);
  return (
    !Number.isNaN(d.getTime()) && localDate(d) === value && value <= localDate()
  );
}
export default function ProgressPhotos() {
  const { checkIns, setCheckIns, history } = useFitness();
  const [photo, setPhoto] = useState(null),
    [date, setDate] = useState(localDate()),
    [note, setNote] = useState("");
  const [weight, setWeight] = useState(""),
    [angle, setAngle] = useState("Front");
  const [beforeId, setBeforeId] = useState(null),
    [afterId, setAfterId] = useState(null);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const sorted = [...checkIns]
    .filter((c) => c.angle === angle)
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const before = sorted.find((c) => c.id === beforeId) || sorted[0];
  const after =
    sorted.find((c) => c.id === afterId) || sorted[sorted.length - 1];
  const days =
    before && after
      ? Math.round(
          (new Date(`${after.date}T12:00:00Z`).getTime() -
            new Date(`${before.date}T12:00:00Z`).getTime()) /
            86400000,
        )
      : 0;
  const sessions =
    before && after
      ? history.filter((h) => h.date >= before.date && h.date <= after.date)
      : [];
  async function attach(camera) {
    setBusy(true);
    setError("");
    try {
      const uri = await pickPhoto(camera);
      if (uri) setPhoto(uri);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function save() {
    if (!photo || busy) return;
    if (
      !validDate(date) ||
      (weight &&
        (!Number.isFinite(Number(weight)) ||
          Number(weight) < 20 ||
          Number(weight) > 500))
    ) {
      setError(
        "Use a real date up to today (YYYY-MM-DD), and optional weight between 20 and 500 kg.",
      );
      return;
    }
    setBusy(true);
    setError("");
    try {
      const uri = await savePhoto(photo);
      setCheckIns((v) => [
        ...v,
        {
          id: `${Date.now()}-${Math.random()}`,
          date,
          note: note.trim(),
          weight: weight ? Number(weight) : null,
          angle,
          photo: uri,
        },
      ]);
      setPhoto(null);
      setNote("");
      setWeight("");
      setBeforeId(null);
      setAfterId(null);
    } catch {
      setError("Could not save your photo. Try again with a smaller image.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Heading>Progress in pictures</Heading>
      <Text style={u.body}>
        Keep a Day 1 baseline and check in about once a month. Use the same
        angle, lighting, distance and clothing for a useful comparison.
      </Text>
      <View style={u.wrap}>
        {["Front", "Side", "Back"].map((a) => (
          <Chip
            key={a}
            active={angle === a}
            onPress={() => {
              setAngle(a);
              setBeforeId(null);
              setAfterId(null);
            }}
          >
            {a}
          </Chip>
        ))}
      </View>
      {sorted.length >= 2 ? (
        <Card>
          <Text style={u.tag}>COMPARE / {angle.toUpperCase()}</Text>
          <Text style={u.small}>Choose a baseline</Text>
          <View style={u.wrap}>
            {sorted.map((c) => (
              <Chip
                key={c.id}
                active={before.id === c.id}
                onPress={() => setBeforeId(c.id)}
              >
                {c.date}
              </Chip>
            ))}
          </View>
          <Text style={u.small}>Choose a follow-up</Text>
          <View style={u.wrap}>
            {sorted.map((c) => (
              <Chip
                key={c.id}
                active={after.id === c.id}
                onPress={() => setAfterId(c.id)}
              >
                {c.date}
              </Chip>
            ))}
          </View>
          {days < 0 || before.id === after.id ? (
            <Text style={u.body}>
              Choose a different follow-up on or after the baseline date.
            </Text>
          ) : (
            <>
              <View style={[u.row, { alignItems: "flex-start", gap: 8 }]}>
                {[before, after].map((c, i) => (
                  <View key={c.id} style={{ flex: 1, gap: 8 }}>
                    <Text style={u.tag}>{i ? "FOLLOW-UP" : "BASELINE"}</Text>
                    <Image
                      accessibilityLabel={`${i ? "Follow-up" : "Baseline"} progress photo ${c.date}`}
                      source={{ uri: c.photo }}
                      resizeMode="contain"
                      style={{
                        width: "100%",
                        aspectRatio: 0.65,
                        backgroundColor: colors.bg,
                        borderRadius: 10,
                      }}
                    />
                    <Text style={u.small}>
                      {c.date}
                      {c.weight ? ` · ${c.weight} kg` : ""}
                    </Text>
                    <Text style={u.small}>{c.note}</Text>
                  </View>
                ))}
              </View>
              <Text style={u.h2}>
                {days} days · {sessions.length} sessions
              </Text>
              <Text style={u.body}>
                {sessions.reduce((n, h) => n + (h.logs?.length || 0), 0)} sets
                logged in this period.
                {before.weight && after.weight
                  ? ` Weight change: ${Math.round((after.weight - before.weight) * 10) / 10} kg.`
                  : ""}
              </Text>
              <Text style={u.small}>
                Photos are a visual journal. Lighting and posture affect
                appearance; the app does not infer body fat or muscle gain from
                an image.
              </Text>
            </>
          )}
        </Card>
      ) : (
        <Card>
          <Text style={u.h2}>
            {sorted.length ? "Your baseline is saved." : "Start with Day 1."}
          </Text>
          <Text style={u.body}>
            Save two {angle.toLowerCase()} photos to unlock a side-by-side
            comparison and a training report for that period.
          </Text>
        </Card>
      )}
      <Card>
        <Text style={u.h2}>Add a check-in</Text>
        <Field
          label="Check-in date (YYYY-MM-DD)"
          value={date}
          onChangeText={setDate}
        />
        <Field
          label="Weight in kg (optional)"
          value={weight}
          onChangeText={setWeight}
          numeric
        />
        <Field
          label="Check-in note (optional)"
          value={note}
          onChangeText={setNote}
          placeholder="Day 1, energy levels, or a milestone"
        />
        <Text style={u.small}>
          Photo angle: {angle}. Saved privately on this device; no cloud backup.
        </Text>
        <Button secondary disabled={busy} onPress={() => attach(false)}>
          Choose progress photo
        </Button>
        <Button secondary disabled={busy} onPress={() => attach(true)}>
          Take progress photo
        </Button>
        {photo && (
          <>
            <Image
              source={{ uri: photo }}
              accessibilityLabel="Check-in preview"
              style={{ width: "100%", height: 220 }}
              resizeMode="contain"
            />
            <Button secondary onPress={() => setPhoto(null)}>
              Remove check-in attachment
            </Button>
          </>
        )}
        <Button disabled={!photo || busy} onPress={save}>
          Save check-in
        </Button>
        {!!error && (
          <Text accessibilityRole="alert" style={{ color: colors.orange }}>
            {error}
          </Text>
        )}
      </Card>
      {sorted.map((c) => (
        <Card key={c.id}>
          <View style={u.row}>
            <Image
              source={{ uri: c.photo }}
              style={{ width: 64, height: 84, borderRadius: 8 }}
              resizeMode="contain"
            />
            <View style={{ flex: 1 }}>
              <Text style={u.h2}>{c.date}</Text>
              <Text style={u.small}>
                {c.angle}
                {c.weight ? ` · ${c.weight} kg` : ""}
              </Text>
              <Text style={u.small}>{c.note}</Text>
            </View>
          </View>
          <Button
            secondary
            onPress={async () => {
              try {
                await deletePhoto(c.photo);
                setCheckIns((v) => v.filter((x) => x.id !== c.id));
              } catch {
                setError("Could not remove this photo. Try again.");
              }
            }}
          >
            Delete check-in {c.date}
          </Button>
        </Card>
      ))}
    </>
  );
}
