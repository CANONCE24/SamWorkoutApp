import { Text } from "../../ui";
import React, { useState } from "react";
import { View, Pressable, Linking } from "react-native";
import { useFitness } from "../../state";
import { meals } from "../../plan";
import MealTracker from "../../MealTracker";
import ConvenienceFoods from "../../ConvenienceFoods";
import { Page, Card, Chip, Heading, Icon, u, colors } from "../../ui";
export default function Meals() {
  const { profile, setProfile } = useFitness(),
    [swaps, setSwaps] = useState([false, false, false]),
    [open, setOpen] = useState(null);
  if (!profile) return null;
  const menu = meals[profile.diet] || meals.Everything;
  return (
    <Page title="Fuel the work." kicker="NUTRITION / EVERYDAY">
      <Text style={u.body}>
        Simple food. Consistent habits. No extreme rules.
      </Text>
      <View style={u.wrap}>
        {Object.keys(meals).map((d) => (
          <Chip
            key={d}
            active={profile.diet === d}
            onPress={() => {
              setProfile({ ...profile, diet: d });
              setSwaps([false, false, false]);
              setOpen(null);
            }}
          >
            {d}
          </Chip>
        ))}
      </View>
      <ConvenienceFoods diet={profile.diet} />
      <MealTracker />
      <Card
        style={{
          backgroundColor: "#263021",
          borderColor: "#425633",
          marginTop: 10,
        }}
      >
        <Text style={u.tag}>YOUR PLATE, SIMPLIFIED</Text>
        <View style={[u.row, { marginVertical: 8 }]}>
          {[
            ["½", "Vegetables\n& fruit"],
            ["¼", "Protein"],
            ["¼", "Whole grains"],
          ].map(([n, label]) => (
            <View key={label} style={{ flex: 1, gap: 5 }}>
              <Text style={[u.big, { color: colors.accent }]}>{n}</Text>
              <Text style={u.small}>{label}</Text>
            </View>
          ))}
        </View>
        <Text style={u.small}>
          Adjust amounts to your appetite, activity, and individual needs.
        </Text>
      </Card>
      <Heading>A day of good food</Heading>
      {menu.map((m, i) => (
        <Card key={i}>
          <View style={u.row}>
            <View
              style={[
                u.circle,
                { backgroundColor: ["#3d3427", "#2d3b2c", "#303044"][i] },
              ]}
            >
              <Icon
                name={
                  ["sunny-outline", "restaurant-outline", "moon-outline"][i]
                }
                color={["#f3c17e", "#c2e49b", "#c3b7f0"][i]}
              />
            </View>
            <Text style={[u.label, { flex: 1, marginBottom: 0 }]}>
              {["BREAKFAST", "LUNCH", "DINNER"][i]}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Swap ${["breakfast", "lunch", "dinner"][i]}`}
              onPress={() =>
                setSwaps((v) => v.map((x, j) => (j === i ? !x : x)))
              }
            >
              <Icon name="swap-horizontal" color={colors.accent} />
            </Pressable>
          </View>
          <Text style={[u.h2, { fontSize: 23 }]}>{swaps[i] ? m[3] : m[0]}</Text>
          <Text style={u.body}>{swaps[i] ? m[4] : m[1]}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setOpen(open === i ? null : i)}
          >
            <Text style={u.link}>
              {open === i ? "Hide preparation −" : "Preparation + "}
            </Text>
          </Pressable>
          {open === i && (
            <View style={{ gap: 12 }}>
              <View style={u.divider} />
              <Text style={u.body}>
                {swaps[i]
                  ? `Prepare a balanced plate with ${m[4]} Cook ingredients as needed, wash produce, and season to taste.`
                  : m[2]}
              </Text>
              <Text style={u.small}>
                Check ingredients for allergens. Cook meat, fish, and eggs
                safely. Portions are flexible.
              </Text>
            </View>
          )}
        </Card>
      ))}
      <Card>
        <Text style={u.h2}>Between meals</Text>
        <Text style={u.body}>
          Try fruit with yogurt, vegetables with hummus, or a handful of nuts if
          suitable for your allergies. Keep water handy around training.
        </Text>
      </Card>
      <Text style={u.small}>
        Meal inspiration, not a prescribed diet or calorie target.
      </Text>
      <Pressable
        onPress={() =>
          Linking.openURL(
            "https://www.canada.ca/en/health-canada/services/food-guide/eating-support/cooking/make-healthy-meals-plate.html",
          )
        }
      >
        <Text style={u.link}>Reference: Canada’s food guide ↗</Text>
      </Pressable>
    </Page>
  );
}
