import { View, Text, StyleSheet, Linking, Pressable } from "react-native";
import { useTheme, spacing } from "../../src/theme";

export default function About() {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>திருக்குறள்</Text>
      <Text style={[styles.body, { color: colors.textSecondary }]}>
        1330 couplets on virtue, wealth, and love, composed by Thiruvalluvar.
        This app shows a kural each day along with translations and commentary.
      </Text>
      <Pressable onPress={() => Linking.openURL("https://github.com/tk120404/thirukkural")}>
        <Text style={{ color: colors.accent, marginTop: spacing.md }}>Data source ↗</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 22 },
});