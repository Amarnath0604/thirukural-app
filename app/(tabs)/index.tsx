import { useState, useCallback } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, RefreshControl } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getKuralOfDay, getAllKurals } from "../../src/data/kuralOfTheDay";
import { useTheme, spacing, radius } from "../../src/theme";
import { useFavorites } from "../../src/context/FavoritesContext";

export default function Home() {
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const kural = getKuralOfDay();
  const { colors } = useTheme();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const allKurals = getAllKurals();

  const favorited = isFavorite(kural.Number);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setRefreshKey((k) => k + 1); // forces re-render in case day rolled over
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  const favoriteKurals = favorites
    .map((num) => allKurals.find((k) => k.Number === num))
    .filter((k): k is NonNullable<typeof k> => Boolean(k))
    .reverse(); // most recently added first

  return (
    <ScrollView
      key={refreshKey}
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }
    >
      <Text style={[styles.eyebrow, { color: colors.accent }]}>
        Kural of the Day · #{kural.Number}
      </Text>

      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <Link
          href={{ pathname: "/kural/[number]", params: { number: String(kural.Number) } }}
          asChild
        >
          <Pressable>
            <Text
              style={[styles.tamil, { color: colors.text }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.6}
            >
              {kural.Line1}
            </Text>
            <Text
              style={[styles.tamil, { color: colors.text }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.6}
            >
              {kural.Line2}
            </Text>

            <View style={[styles.divider, { backgroundColor: colors.divider }]} />

            <Text style={[styles.translit, { color: colors.textSecondary }]}>
              {kural.transliteration1}
            </Text>
            <Text style={[styles.translit, { color: colors.textSecondary }]}>
              {kural.transliteration2}
            </Text>

            <View style={[styles.divider, { backgroundColor: colors.divider }]} />

            <Text style={[styles.translation, { color: colors.text }]}>
              {kural.Translation}
            </Text>
          </Pressable>
        </Link>

        <Pressable
          style={[
            styles.favButton,
            {
              backgroundColor: favorited ? colors.accent : "transparent",
              borderColor: colors.accent,
            },
          ]}
          onPress={() => toggleFavorite(kural.Number)}
        >
          <Ionicons
            name={favorited ? "heart" : "heart-outline"}
            size={18}
            color={favorited ? colors.background : colors.accent}
          />
          <Text
            style={[
              styles.favButtonText,
              { color: favorited ? colors.background : colors.accent },
            ]}
          >
            {favorited ? "Added to Favorites" : "Add to Favorites"}
          </Text>
        </Pressable>
      </View>

      {favoriteKurals.length > 0 && (
        <View style={{ marginTop: spacing.xl }}>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>Favorites</Text>
          {favoriteKurals.map((k) => (
            <Link
              key={k.Number}
              href={{ pathname: "/kural/[number]", params: { number: String(k.Number) } }}
              asChild
            >
              <Pressable style={[styles.favCard, { backgroundColor: colors.surface }]}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>
                    #{k.Number}
                  </Text>
                  <Text style={{ color: colors.text, fontSize: 14, marginTop: 2 }}>
                    {k.Line1}
                  </Text>
                  <Text style={{ color: colors.text, fontSize: 14 }}>{k.Line2}</Text>
                </View>
                <Ionicons name="heart" size={18} color={colors.accent} />
              </Pressable>
            </Link>
          ))}
        </View>
      )}

      <Link href="/kurals" asChild>
        <Pressable style={[styles.button, { backgroundColor: colors.accent }]}>
          <Text style={[styles.buttonText, { color: colors.background }]}>
            Browse All 1330 Kurals
          </Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: spacing.xl, minHeight: "100%" },
  eyebrow: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
    textAlign: "center",
    marginBottom: spacing.md,
  },
  card: { borderRadius: radius, paddingVertical: spacing.lg, paddingHorizontal: spacing.md },
  tamil: { fontSize: 20, lineHeight: 30, fontWeight: "500" },
  divider: { height: 1, marginVertical: spacing.md },
  translit: { fontSize: 14, fontStyle: "italic", lineHeight: 20 },
  translation: { fontSize: 16, lineHeight: 24 },
  favButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1.5,
    borderRadius: radius,
    paddingVertical: 12,
    marginTop: spacing.lg,
  },
  favButtonText: { fontSize: 14, fontWeight: "600" },
  favCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: radius,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  button: {
    marginTop: spacing.xl,
    borderRadius: radius,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  buttonText: { fontWeight: "700", fontSize: 15 },
});