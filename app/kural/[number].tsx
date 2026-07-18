import { useLocalSearchParams } from "expo-router";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getAllKurals } from "../../src/data/kuralOfTheDay";
import { useTheme, spacing, radius } from "../../src/theme";
import { useFavorites } from "../../src/context/FavoritesContext";

const COMMENTATORS = [
  { key: "mv", label: "M. Varadharasanar" },
  { key: "sp", label: "Solomon Pappaiah" },
  { key: "mk", label: "Karunanidhi" },
] as const;

export default function KuralDetail() {
  const { number } = useLocalSearchParams<{ number: string }>();
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const all = getAllKurals();
  const kural = all.find((k) => String(k.Number) === number);

  if (!kural) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFound, { color: colors.text }]}>Kural not found.</Text>
      </View>
    );
  }

  const favorited = isFavorite(kural.Number);

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.eyebrow, { color: colors.accent }]}>Kural #{kural.Number}</Text>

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

      <Pressable
        style={[
          styles.favButton,
          {
            backgroundColor: favorited ? colors.accent : colors.surface,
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

      <View style={[styles.divider, { backgroundColor: colors.divider }]} />

      <Section title="Translation" colors={colors}>
        <Text style={[styles.body, { color: colors.text }]}>{kural.Translation}</Text>
      </Section>

      <Section title="Explanation" colors={colors}>
        <Text style={[styles.body, { color: colors.text }]}>{kural.explanation}</Text>
      </Section>

      <Section title="Couplet" colors={colors}>
        <Text style={[styles.body, { color: colors.text }]}>{kural.couplet}</Text>
      </Section>

      {COMMENTATORS.map(({ key, label }) => {
        const text = kural[key];
        if (!text) return null;
        return (
          <Section key={key} title={label} colors={colors}>
            <Text style={[styles.tamilBody, { color: colors.text }]}>{text}</Text>
          </Section>
        );
      })}
    </ScrollView>
  );
}

function Section({
  title,
  children,
  colors,
}: {
  title: string;
  children: React.ReactNode;
  colors: { accent: string };
}) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.accent }]}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    minHeight: "100%",
  },
  notFound: { fontSize: 16 },
  eyebrow: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: spacing.md,
  },
  tamil: {
    fontSize: 20,
    lineHeight: 30,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    marginVertical: spacing.md,
  },
  translit: {
    fontSize: 14,
    fontStyle: "italic",
    lineHeight: 20,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  body: {
    fontSize: 15,
    lineHeight: 23,
  },
  tamilBody: {
    fontSize: 15,
    lineHeight: 24,
  },
  favButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1.5,
    borderRadius: radius,
    paddingVertical: 12,
    marginTop: spacing.md,
  },
  favButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});