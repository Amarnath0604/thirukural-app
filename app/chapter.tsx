import { useLocalSearchParams, Link } from "expo-router";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { getAllKurals } from "../src/data/kuralOfTheDay";
import { useTheme, spacing, radius } from "../src/theme";

export default function Chapter() {
  const { start, end } = useLocalSearchParams<{ start: string; end: string }>();
  const { colors } = useTheme();
  const all = getAllKurals();

  const startNum = Number(start);
  const endNum = Number(end);
  const kurals = all.filter((k) => k.Number >= startNum && k.Number <= endNum);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={kurals}
        keyExtractor={(item) => String(item.Number)}
        contentContainerStyle={{ padding: spacing.md }}
        renderItem={({ item }) => (
          <Link
            href={{ pathname: "/kural/[number]", params: { number: String(item.Number) } }}
            asChild
          >
            <Pressable style={[styles.card, { backgroundColor: colors.surface }]}>
              <Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>
                #{item.Number}
              </Text>
              <Text style={{ color: colors.text, fontSize: 15, marginTop: 4 }}>
                {item.Line1}
              </Text>
              <Text style={{ color: colors.text, fontSize: 15 }}>{item.Line2}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { borderRadius: radius, padding: spacing.md, marginBottom: spacing.sm },
});