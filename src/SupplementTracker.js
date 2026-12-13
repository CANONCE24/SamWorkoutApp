import React, { useState } from "react";
import { View, TextInput } from "react-native";
import { Text, Card, Button, Chip, u, colors } from "./ui";
import { useFitness } from "./state";
import { supplementLabelError, supplementIntake } from "./supplements";

const emptyLabel = () => ({ name: "", serving: "", kcal: "", protein: "" });
const currentTime = () => {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
};
function Field({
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

export default function SupplementTracker({ date }) {
  const { profile, setProfile, setFoodLog } = useFitness();
  const products = profile.supplements || [];
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState(emptyLabel);
  const [selected, setSelected] = useState(null);
  const [servings, setServings] = useState("");
  const [time, setTime] = useState(currentTime);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const product = products.find((item) => item.id === selected);
  function startEdit(item = null) {
    setEditId(item?.id || null);
    setDraft(
      item
        ? { ...item, kcal: String(item.kcal), protein: String(item.protein) }
        : emptyLabel(),
    );
    setEditing(true);
    setPreview(null);
    setError("");
    setMessage("");
  }
  function saveLabel() {
    const validation = supplementLabelError(draft);
    if (validation) {
      setError(validation);
      return;
    }
    const saved = {
      id: editId || `supp-${Date.now()}-${Math.random()}`,
      name: draft.name.trim(),
      serving: draft.serving.trim(),
      kcal: Number(draft.kcal),
      protein: Number(draft.protein),
    };
    setProfile((previous) => ({
      ...previous,
      supplements: editId
        ? (previous.supplements || []).map((item) =>
            item.id === editId ? saved : item,
          )
        : [...(previous.supplements || []), saved],
    }));
    setSelected(saved.id);
    setEditing(false);
    setServings("");
    setPreview(null);
    setError("");
    setMessage("Product saved. Log it below when taken.");
  }
  return (
    <Card>
      <Text style={u.tag}>SUPPLEMENTS / LABEL-BASED</Text>
      <Text style={u.h2}>Whey & supplements</Text>
      <Text style={u.body}>
        Save your product label, then record what you took. Calories and protein
        count toward your food diary totals.
      </Text>
      <Button secondary onPress={() => setExpanded((value) => !value)}>
        {expanded ? "Close supplement tracker" : "Open supplement tracker"}
      </Button>
      {expanded && (
        <>
          <Text style={u.small}>
            Logging for {date}. Use the diary date buttons to change the day.
            This records intake; serving amounts come from you and your label.
          </Text>
          <View style={u.wrap}>
            {products.map((item) => (
              <Chip
                key={item.id}
                active={selected === item.id}
                onPress={() => {
                  setSelected(item.id);
                  setServings("");
                  setPreview(null);
                  setEditing(false);
                  setError("");
                  setMessage("");
                }}
              >
                {item.name}
              </Chip>
            ))}
          </View>
          {!products.length && (
            <Text style={u.small}>
              No supplements saved yet. Add your whey, creatine, vitamins or
              another product.
            </Text>
          )}
          <Button secondary onPress={() => startEdit()}>
            Add supplement product
          </Button>
          {editing ? (
            <>
              <Field
                label="Supplement name"
                value={draft.name}
                placeholder="My whey protein"
                onChangeText={(name) => setDraft({ ...draft, name })}
              />
              <Field
                label="One label serving"
                value={draft.serving}
                placeholder="e.g. 1 scoop (30g) or 2 capsules"
                onChangeText={(serving) => setDraft({ ...draft, serving })}
              />
              <Field
                label="Calories per serving (kcal)"
                value={draft.kcal}
                numeric
                onChangeText={(kcal) => setDraft({ ...draft, kcal })}
              />
              <Field
                label="Protein per serving (g)"
                value={draft.protein}
                numeric
                onChangeText={(protein) => setDraft({ ...draft, protein })}
              />
              <Text style={u.small}>
                Copy nutrition for one full label serving. A scoop's weight is
                not its protein content. Enter 0 only for known zero values. Log
                milk or other mixers separately.
              </Text>
              <Button onPress={saveLabel}>Save supplement product</Button>
              <Button
                secondary
                onPress={() => {
                  setEditing(false);
                  setError("");
                }}
              >
                Cancel product changes
              </Button>
            </>
          ) : (
            product && (
              <>
                <Text style={u.h2}>{product.name}</Text>
                <Text style={u.body}>
                  1 serving = {product.serving}
                  {"\n"}
                  {product.kcal} kcal · {product.protein}g protein per serving
                </Text>
                <Field
                  label="Supplement servings taken"
                  value={servings}
                  numeric
                  placeholder="e.g. 0.5 or 1"
                  onChangeText={(value) => {
                    setServings(value);
                    setPreview(null);
                  }}
                />
                <Field
                  label="Time taken (HH:mm)"
                  value={time}
                  onChangeText={(value) => {
                    setTime(value);
                    setPreview(null);
                  }}
                />
                <Button
                  onPress={() => {
                    try {
                      setPreview(supplementIntake(product, servings, time));
                      setError("");
                      setMessage("");
                    } catch (failure) {
                      setPreview(null);
                      setError(failure.message);
                    }
                  }}
                >
                  Review supplement intake
                </Button>
                {preview && (
                  <>
                    <Text style={u.body}>
                      Ready to log: {preview.servings} serving(s) on {date} at{" "}
                      {preview.time}. {Math.round(preview.kcal)} kcal ·{" "}
                      {Math.round(preview.protein)}g protein.
                    </Text>
                    <Button
                      onPress={() => {
                        setFoodLog((previous) => [
                          {
                            ...preview,
                            date,
                            id: `intake-${Date.now()}-${Math.random()}`,
                          },
                          ...previous,
                        ]);
                        setPreview(null);
                        setServings("");
                        setMessage(
                          `Intake recorded for ${date}. Included in diary totals.`,
                        );
                      }}
                    >
                      Confirm taken & log
                    </Button>
                  </>
                )}
                <Button secondary onPress={() => startEdit(product)}>
                  Edit selected product
                </Button>
                <Button
                  secondary
                  onPress={() => {
                    setProfile((previous) => ({
                      ...previous,
                      supplements: (previous.supplements || []).filter(
                        (item) => item.id !== selected,
                      ),
                    }));
                    setSelected(null);
                    setPreview(null);
                    setMessage(
                      "Product removed. Previous intake records are kept.",
                    );
                    setError("");
                  }}
                >
                  Remove selected product
                </Button>
              </>
            )
          )}
          {!!error && (
            <Text accessibilityRole="alert" style={{ color: colors.orange }}>
              {error}
            </Text>
          )}
          {!!message && (
            <Text accessibilityLiveRegion="polite" style={u.small}>
              {message}
            </Text>
          )}
        </>
      )}
    </Card>
  );
}
