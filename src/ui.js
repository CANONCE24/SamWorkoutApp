import React from "react";
import {
  View,
  Text as NativeText,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
export function Text(props) {
  return (
    <NativeText
      {...props}
      style={[
        { fontFamily: Platform.OS === "web" ? "Arial" : "System" },
        props.style,
      ]}
    />
  );
}
export const colors = {
  bg: "#101212",
  surface: "#1b1e1d",
  raised: "#252a27",
  border: "#303630",
  text: "#f5f7f1",
  muted: "#a0a99d",
  accent: "#d1fa70",
  black: "#142008",
  orange: "#efb274",
};
/** @param {{name: any, size?: number, color?: import('react-native').ColorValue}} props */
export function Icon({ name, size = 22, color = colors.text }) {
  return (
    <Ionicons
      name={name}
      size={size}
      color={typeof color === "number" ? colors.text : color}
    />
  );
}
export function Page({
  children = null,
  title = "",
  kicker = "",
  action = null,
}) {
  return (
    <SafeAreaView style={u.root} edges={["top", "left", "right"]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={u.page}
      >
        <View style={u.row}>
          <View style={{ flex: 1 }}>
            {!!kicker && <Text style={u.label}>{kicker}</Text>}
            {!!title && <Text style={u.title}>{title}</Text>}
          </View>
          {action}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
export function Button({
  children,
  onPress,
  secondary = false,
  disabled = false,
  icon = undefined,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={typeof children === "string" ? children : undefined}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        u.button,
        secondary && { backgroundColor: colors.raised },
        (disabled || pressed) && { opacity: 0.5 },
      ]}
    >
      {icon && (
        <Icon name={icon} color={secondary ? colors.text : colors.black} />
      )}
      <Text style={[u.buttonText, secondary && { color: colors.text }]}>
        {children}
      </Text>
    </Pressable>
  );
}
export function Card({ children, style = {} }) {
  return <View style={[u.card, style]}>{children}</View>;
}
export function Chip({ children, active, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[
        u.chip,
        active && {
          backgroundColor: colors.accent,
          borderColor: colors.accent,
        },
      ]}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: "700",
          color: active ? colors.black : colors.muted,
        }}
      >
        {children}
      </Text>
    </Pressable>
  );
}
export function Heading({ children, right = null }) {
  return (
    <View style={[u.row, { marginTop: 26, marginBottom: 14 }]}>
      <Text style={u.h2}>{children}</Text>
      {right}
    </View>
  );
}
export const u = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  page: {
    padding: 22,
    paddingBottom: 36,
    width: "100%",
    maxWidth: 650,
    alignSelf: "center",
    gap: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 9,
  },
  title: {
    fontSize: 34,
    lineHeight: 39,
    fontWeight: "900",
    letterSpacing: -1.3,
    color: colors.text,
  },
  h2: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.4,
  },
  body: { fontSize: 14, lineHeight: 22, color: colors.muted },
  small: { fontSize: 12, lineHeight: 18, color: colors.muted },
  card: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderRadius: 14,
    flexDirection: "row",
    gap: 9,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
  },
  buttonText: { fontWeight: "800", fontSize: 15, color: colors.black },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 13,
    borderRadius: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.raised,
    justifyContent: "center",
    alignItems: "center",
  },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 8 },
  link: { fontSize: 13, fontWeight: "700", color: colors.accent },
  big: {
    fontSize: 35,
    fontWeight: "900",
    color: colors.text,
    letterSpacing: -1,
  },
  tag: {
    color: colors.accent,
    fontSize: 10,
    letterSpacing: 1.3,
    fontWeight: "800",
  },
  thumbnail: {
    width: 68,
    height: 68,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  listRow: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
});
