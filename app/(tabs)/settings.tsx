import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTheme, spacing, radius } from "../../src/theme";

const OPTIONS: { label: string; value: "light" | "dark" | "system" }[] = [
  { label: "System", value: "system" },
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
];

export default function Settings() {
  const { colors, mode, setMode } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>APPEARANCE</Text>
      <View style={[styles.group, { backgroundColor: colors.surface, borderRadius: radius }]}>
        {OPTIONS.map((opt) => (
          <Pressable
            key={opt.value}
            style={styles.row}
            onPress={() => setMode(opt.value)}
          >
            <Text style={{ color: colors.text, fontSize: 15 }}>{opt.label}</Text>
            {mode === opt.value && <Text style={{ color: colors.accent }}>✓</Text>}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  label: { fontSize: 12, fontWeight: "700", letterSpacing: 1, marginBottom: spacing.sm },
  group: { overflow: "hidden" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
}); 