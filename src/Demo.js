import { Text } from "./ui";
import React, { useEffect, useState } from "react";
import { Image, View, Pressable, AccessibilityInfo } from "react-native";
import { photos } from "./catalog";
import { colors, u, Icon } from "./ui";
export default function Demo({ exercise }) {
  const [frame, setFrame] = useState(0),
    [play, setPlay] = useState(false),
    [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduced,
    );
    return () => sub.remove();
  }, []);
  useEffect(() => {
    setFrame(0);
    setPlay(false);
  }, [exercise.id]);
  useEffect(() => {
    if (!play || reduced) return;
    const id = setInterval(() => setFrame((v) => 1 - v), 1600);
    return () => clearInterval(id);
  }, [play, reduced]);
  return (
    <View
      style={{ borderRadius: 20, overflow: "hidden", backgroundColor: "#fff" }}
    >
      <Image
        source={photos[exercise.sourceId][frame]}
        style={{ width: "100%", height: 260 }}
        resizeMode="contain"
        accessibilityLabel={`${exercise.name}, ${frame ? "end" : "start"} position`}
      />
      <View style={[u.row, { padding: 14, backgroundColor: colors.raised }]}>
        <View style={u.wrap}>
          {["Start", "Finish"].map((label, i) => (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: frame === i }}
              key={label}
              onPress={() => {
                setPlay(false);
                setFrame(i);
              }}
              style={{
                padding: 10,
                borderRadius: 8,
                backgroundColor: frame === i ? colors.accent : colors.surface,
              }}
            >
              <Text
                style={{
                  color: frame === i ? colors.black : colors.muted,
                  fontWeight: "700",
                  fontSize: 12,
                }}
              >
                {i + 1} · {label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={play ? "Pause positions" : "Play positions"}
          onPress={() => (reduced ? setFrame(1 - frame) : setPlay(!play))}
          style={u.circle}
        >
          <Icon name={play ? "pause" : "play"} color={colors.accent} />
        </Pressable>
      </View>
      <Text
        style={[
          u.small,
          {
            backgroundColor: colors.raised,
            paddingHorizontal: 16,
            paddingBottom: 12,
          },
        ]}
      >
        Two-position photo guide · not a continuous video
      </Text>
    </View>
  );
}
