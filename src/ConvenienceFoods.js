import React, { useState } from "react";
import { View, Linking } from "react-native";
import { Text, Card, Button, Chip, u, colors } from "./ui";
import { convenienceFoods } from "./data/convenienceFoods";

export default function ConvenienceFoods({ diet }) {
  const [expanded, setExpanded] = useState(false);
  const [budget, setBudget] = useState(100);
  const [proteinOnly, setProteinOnly] = useState(false);
  const [linkError, setLinkError] = useState(false);
  const options = convenienceFoods
    .filter((food) => food.price[1] <= budget)
    .filter((food) => diet !== "Vegetarian" || food.vegetarian)
    .filter((food) => !proteinOnly || food.protein[0] >= 20)
    .sort((a, b) => a.price[1] - b.price[1]);

  return (
    <Card style={{ borderColor: "#425633" }}>
      <Text style={u.tag}>QUICK PICKS / PHILIPPINES</Text>
      <Text style={u.h2}>7-Eleven budget protein</Text>
      <Text style={u.body}>
        Affordable snacks and quick meals for busy days. Find a protein option
        that fits your budget, including a comfort-food pick.
      </Text>
      <Button secondary onPress={() => setExpanded((value) => !value)}>
        {expanded ? "Hide 7-Eleven picks" : "Browse 7-Eleven picks"}
      </Button>
      {expanded && (
        <>
          <Text style={u.small}>Estimated spending per serving</Text>
          <View style={u.wrap}>
            {[50, 100, 150].map((amount) => (
              <Chip
                key={amount}
                active={budget === amount}
                onPress={() => setBudget(amount)}
              >
                {`Up to ₱${amount}`}
              </Chip>
            ))}
          </View>
          <View style={u.wrap}>
            <Chip active={!proteinOnly} onPress={() => setProteinOnly(false)}>
              All protein picks
            </Chip>
            <Chip active={proteinOnly} onPress={() => setProteinOnly(true)}>
              20g+ protein
            </Chip>
          </View>
          <Text style={u.small}>
            Planning estimates only, not live prices or official nutrition.
            Filters use the upper price estimate and lower protein estimate.
            Stock, portions and prices vary by branch. Check shelf prices and
            package labels, including allergens.
          </Text>
          {diet === "Vegetarian" && (
            <Text style={u.small}>
              Showing vegetarian picks (includes eggs and dairy).
            </Text>
          )}
          <Text accessibilityLiveRegion="polite" style={u.tag}>
            {options.length} {options.length === 1 ? "PICK" : "PICKS"} MATCH
          </Text>
          {options.length === 0 && (
            <Text style={u.body}>
              No picks match these filters. Try a higher budget or All protein
              picks.
            </Text>
          )}
          {options.map((food) => (
            <View
              key={food.id}
              style={{
                gap: 8,
                borderTopWidth: 1,
                borderTopColor: colors.border,
                paddingTop: 16,
              }}
            >
              <Text style={u.h2}>{food.name}</Text>
              <Text style={u.small}>{food.serving}</Text>
              <View style={u.wrap}>
                <Text style={{ color: colors.accent, fontWeight: "700" }}>
                  Est. ₱{food.price[0]}–{food.price[1]}
                </Text>
                <Text style={{ color: colors.text, fontWeight: "700" }}>
                  ~{food.protein[0]}–{food.protein[1]}g protein
                </Text>
              </View>
              <Text style={u.body}>{food.tip}</Text>
              <Text style={u.small}>Allergens: {food.allergens}.</Text>
            </View>
          ))}
          <Text style={u.small}>
            Eaten one of these? Use Label / custom meal in your food diary below
            and enter the totals for the portion you ate.
          </Text>
          <Button
            secondary
            onPress={async () => {
              setLinkError(false);
              try {
                await Linking.openURL(
                  "https://www.foodpanda.ph/shop/h6jh/7-eleven-channel-7",
                );
              } catch {
                setLinkError(true);
              }
            }}
          >
            View example store listing
          </Button>
          <Text style={u.small}>
            Availability examples checked December 13, 2026. Delivery prices may
            differ.
          </Text>
          {linkError && (
            <Text accessibilityRole="alert" style={u.small}>
              Could not open the listing. Please try again.
            </Text>
          )}
        </>
      )}
    </Card>
  );
}
