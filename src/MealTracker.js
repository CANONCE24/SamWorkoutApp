import React, { useState } from "react";
import { View, TextInput, Image } from "react-native";
import { Text, Card, Heading, Button, Chip, u, colors } from "./ui";
import { useFitness } from "./state";
import { localDate } from "./plan";
import {
  foods,
  estimateMeal,
  totals,
  validTargets,
  mealAdvice,
} from "./nutrition";
import { pickPhoto, savePhoto, deletePhoto } from "./photoStorage";
import SupplementTracker from "./SupplementTracker";

export function Field({
  label,
  value,
  onChangeText,
  numeric = false,
  placeholder = "",
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={u.small}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        keyboardType={numeric ? "decimal-pad" : "default"}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={u.input}
      />
    </View>
  );
}
export default function MealTracker() {
  const { profile, setProfile, foodLog, setFoodLog } = useFitness();
  const [date, setDate] = useState(localDate());
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState(null);
  const [manual, setManual] = useState(false);
  const [kcal, setKcal] = useState("");
  const [protein, setProtein] = useState("");
  const [targetKcal, setTargetKcal] = useState(
    String(profile.nutritionTargets?.kcal || ""),
  );
  const [targetProtein, setTargetProtein] = useState(
    String(profile.nutritionTargets?.protein || ""),
  );
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const entries = foodLog.filter((e) => e.date === date);
  const total = totals(entries);
  function review() {
    setError("");
    if (manual) {
      if (
        !text.trim() ||
        !kcal.trim() ||
        !protein.trim() ||
        !Number.isFinite(Number(kcal)) ||
        !Number.isFinite(Number(protein)) ||
        Number(kcal) <= 0 ||
        Number(kcal) > 10000 ||
        Number(protein) < 0 ||
        Number(protein) > 500
      ) {
        setError(
          "Enter a meal name, 1–10000 kcal and 0–500g protein from the label or recipe.",
        );
        return;
      }
      setPreview({ kcal: Number(kcal), protein: Number(protein), items: [] });
    } else {
      const result = estimateMeal(text);
      if (result.errors.length) {
        setError(result.errors.join("\n"));
        setPreview(null);
        return;
      }
      setPreview(result);
    }
  }
  async function attach(camera) {
    setError("");
    setBusy(true);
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
    if (!preview || busy) return;
    setBusy(true);
    setError("");
    try {
      const uri = await savePhoto(photo);
      setFoodLog((v) => [
        {
          id: `${Date.now()}-${Math.random()}`,
          date,
          name: text.trim(),
          kcal: preview.kcal,
          protein: preview.protein,
          photo: uri,
        },
        ...v,
      ]);
      setText("");
      setPhoto(null);
      setPreview(null);
      setKcal("");
      setProtein("");
    } catch {
      setError("Could not save the photo. Try a smaller image.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Heading>Your food diary</Heading>
      <View style={u.wrap}>
        {[0, 1, 2, 3, 4, 5, 6].map((offset) => {
          const d = new Date();
          d.setDate(d.getDate() - offset);
          const key = localDate(d);
          return (
            <Chip key={key} active={date === key} onPress={() => setDate(key)}>
              {offset === 0 ? "Today" : key.slice(5)}
            </Chip>
          );
        })}
      </View>
      <Card>
        <Text style={u.tag}>{date} / LOGGED</Text>
        <Text style={u.h2}>
          {Math.round(total.kcal)} kcal · {Math.round(total.protein)}g protein
        </Text>
        <Text style={u.body}>
          {mealAdvice(total, profile.nutritionTargets, profile.diet)}
        </Text>
      </Card>
      <SupplementTracker key={date} date={date} />
      <Card>
        <Text style={u.h2}>My daily targets</Text>
        <Text style={u.small}>
          Enter targets you have chosen or agreed with a dietitian. These are
          comparison goals, not automatically prescribed needs.
        </Text>
        <Field
          label="Daily calorie target (kcal)"
          value={targetKcal}
          onChangeText={setTargetKcal}
          numeric
        />
        <Field
          label="Daily protein target (g)"
          value={targetProtein}
          onChangeText={setTargetProtein}
          numeric
        />
        <Button
          secondary
          onPress={() => {
            if (!validTargets(targetKcal, targetProtein)) {
              setError("Enter a target of 500–10000 kcal and 10–500g protein.");
              return;
            }
            setProfile({
              ...profile,
              nutritionTargets: {
                kcal: Number(targetKcal),
                protein: Number(targetProtein),
              },
            });
            setError("");
          }}
        >
          Save targets
        </Button>
      </Card>
      <Card>
        <Text style={u.h2}>What will you eat?</Text>
        <Text style={u.small}>
          Add a photo as a reference, then confirm foods and portions. Photo
          recognition is not connected; the image alone cannot calculate
          nutrition.
        </Text>
        <View style={u.wrap}>
          <Chip
            active={!manual}
            onPress={() => {
              setManual(false);
              setPreview(null);
            }}
          >
            Food + grams
          </Chip>
          <Chip
            active={manual}
            onPress={() => {
              setManual(true);
              setPreview(null);
            }}
          >
            Label / custom meal
          </Chip>
        </View>
        <Field
          label={manual ? "Meal name" : "Foods and portions"}
          value={text}
          onChangeText={(v) => {
            setText(v);
            setPreview(null);
          }}
          placeholder={manual ? "Chicken tinola" : "150g rice, 100g chicken"}
        />
        {!manual && (
          <Text style={u.small}>
            Supported names: {foods.map((f) => f.name).join(", ")}. Cooked
            weights except dry oats; milk and oil also use grams. Include sauces
            and oils separately or use custom totals.
          </Text>
        )}
        {manual && (
          <>
            <Field
              label="Meal calories (kcal)"
              value={kcal}
              onChangeText={(v) => {
                setKcal(v);
                setPreview(null);
              }}
              numeric
            />
            <Field
              label="Meal protein (g)"
              value={protein}
              onChangeText={(v) => {
                setProtein(v);
                setPreview(null);
              }}
              numeric
            />
          </>
        )}
        <Button secondary disabled={busy} onPress={() => attach(false)}>
          Attach meal photo
        </Button>
        <Button secondary disabled={busy} onPress={() => attach(true)}>
          Take meal photo
        </Button>
        {photo && (
          <>
            <Image
              source={{ uri: photo }}
              accessibilityLabel="Meal photo preview"
              style={{ width: "100%", height: 180, borderRadius: 12 }}
              resizeMode="contain"
            />
            <Button secondary onPress={() => setPhoto(null)}>
              Remove attachment
            </Button>
          </>
        )}
        <Button onPress={review}>Calculate meal</Button>
        {preview && (
          <>
            <Text style={u.h2}>
              Estimated: {Math.round(preview.kcal)} kcal ·{" "}
              {Math.round(preview.protein)}g protein
            </Text>
            {preview.items.map((item, index) => (
              <Text key={index} style={u.small}>
                {item.grams}g {item.label}
              </Text>
            ))}
            <Text style={u.body}>
              {mealAdvice(
                totals([total, preview]),
                profile.nutritionTargets,
                profile.diet,
              )}
            </Text>
            <Text style={u.small}>
              Preview only. Confirm when eaten to include this meal in your
              diary.
            </Text>
            <Button disabled={busy} onPress={save}>
              Confirm eaten & save
            </Button>
          </>
        )}
      </Card>
      {!!error && (
        <Text accessibilityRole="alert" style={{ color: colors.orange }}>
          {error}
        </Text>
      )}
      {!entries.length && (
        <Text style={u.small}>
          No meals or supplements recorded for this day yet.
        </Text>
      )}
      {entries.map((entry) => (
        <Card key={entry.id}>
          {entry.kind === "supplement" && (
            <Text style={u.tag}>SUPPLEMENT · {entry.time}</Text>
          )}
          <Text style={u.h2}>{entry.name}</Text>
          {entry.kind === "supplement" && (
            <Text style={u.small}>
              {entry.servings} serving(s) · 1 serving = {entry.serving}
            </Text>
          )}
          <Text style={u.body}>
            {Math.round(entry.kcal)} kcal · {Math.round(entry.protein)}g protein
          </Text>
          {entry.photo && (
            <Image
              source={{ uri: entry.photo }}
              style={{ width: "100%", height: 140 }}
              resizeMode="contain"
            />
          )}
          <Button
            secondary
            onPress={async () => {
              try {
                await deletePhoto(entry.photo);
                setFoodLog((v) => v.filter((e) => e.id !== entry.id));
              } catch {
                setError("Could not remove this photo. Please try again.");
              }
            }}
          >
            {entry.kind === "supplement"
              ? "Delete supplement intake"
              : "Delete meal"}
          </Button>
        </Card>
      ))}
      <Text style={u.small}>
        Generic food estimates, rounded from USDA reference values. Recipes and
        brands vary; use package totals when available. Entries and photos stay
        on this device.
      </Text>
    </>
  );
}
