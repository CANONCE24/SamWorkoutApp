import { Text } from "../../ui";
import React, { useState } from "react";
import { View, TextInput, Image, Pressable } from "react-native";
import { router } from "expo-router";
import { library, photos } from "../../catalog";
import { Page, Chip, Icon, u, colors } from "../../ui";
export default function Library() {
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All");
  const list = library.filter(
    (e) =>
      `${e.name} ${e.muscle} ${e.equipment}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (filter === "All" ||
        (filter === "Bodyweight"
          ? e.equipment === "body only"
          : filter === "Dumbbells"
            ? e.equipment === "dumbbell"
            : ["cable", "machine"].includes(e.equipment))),
  );
  return (
    <Page title="Move with confidence." kicker="EXERCISE LIBRARY">
      <Text style={u.body}>Real demonstrations. Clear cues. Better reps.</Text>
      <View style={[u.row, u.input]}>
        <Icon name="search" color={colors.muted} />
        <TextInput
          accessibilityLabel="Search exercises"
          placeholder="Search exercise or muscle"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          style={{ color: colors.text, flex: 1, fontSize: 15 }}
        />
      </View>
      <View style={u.wrap}>
        {["All", "Bodyweight", "Dumbbells", "Machines"].map((f) => (
          <Chip key={f} active={f === filter} onPress={() => setFilter(f)}>
            {f}
          </Chip>
        ))}
      </View>
      <Text style={[u.label, { marginTop: 16 }]}>
        {list.length} MOVEMENTS / OFFLINE GUIDES
      </Text>
      {list.map((e) => (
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
            <Text style={[u.h2, { fontSize: 16 }]}>{e.name}</Text>
            <Text style={u.small}>
              {e.muscle} · {e.equipment}
            </Text>
          </View>
          <Icon name="chevron-forward" size={18} />
        </Pressable>
      ))}
      {!list.length && (
        <Text style={u.body}>
          No matching movements. Try a muscle name or another filter.
        </Text>
      )}
    </Page>
  );
}
