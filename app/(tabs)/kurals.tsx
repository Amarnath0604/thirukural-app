import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { getSections } from "../../src/data/getSections";
import { getAllKurals } from "../../src/data/kuralOfTheDay";
import { useTheme, spacing, radius } from "../../src/theme";

export default function Kurals() {
  const { colors } = useTheme();
  const router = useRouter();
  const sections = getSections();
  const allKurals = getAllKurals();

  const [query, setQuery] = useState("");
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const searching = query.trim().length > 0;
  const searchResults = searching
    ? allKurals.filter(
        (k) =>
          k.Translation.toLowerCase().includes(query.toLowerCase()) ||
          k.explanation.toLowerCase().includes(query.toLowerCase()) ||
          k.Line1.includes(query) ||
          k.Line2.includes(query) ||
          String(k.Number).includes(query)
      )
    : [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TextInput
        placeholder="Search kurals..."
        placeholderTextColor={colors.textSecondary}
        value={query}
        onChangeText={setQuery}
        style={[
          styles.search,
          { backgroundColor: colors.surface, color: colors.text, borderRadius: radius },
        ]}
      />

      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
        {searching ? (
          searchResults.length > 0 ? (
            searchResults.map((k) => (
              <Pressable
                key={k.Number}
                style={[
                  styles.kuralRow,
                  { backgroundColor: colors.surface, borderRadius: radius },
                ]}
                onPress={() => router.push({ pathname: "/kural/[number]", params: { number: String(k.Number) } })}
              >
                <Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>
                  #{k.Number}
                </Text>
                <Text style={{ color: colors.text, fontSize: 15, marginTop: 2 }}>
                  {k.Line1}
                </Text>
                <Text style={{ color: colors.text, fontSize: 15 }}>{k.Line2}</Text>
              </Pressable>
            ))
          ) : (
            <Text style={{ color: colors.textSecondary, textAlign: "center", marginTop: spacing.xl }}>
              No kurals found.
            </Text>
          )
        ) : (
          sections.map((section) => {
            const isOpen = openSection === section.number;
            return (
              <View key={section.number} style={{ marginBottom: spacing.md }}>
                <Pressable
                  style={[
                    styles.sectionCard,
                    { backgroundColor: colors.surface, borderRadius: radius },
                  ]}
                  onPress={() => setOpenSection(isOpen ? null : section.number)}
                >
                  <View>
                    <Text style={{ color: colors.text, fontSize: 17, fontWeight: "700" }}>
                      {section.name}
                    </Text>
                    <Text style={{ color: colors.textSecondary, fontSize: 13, marginTop: 2 }}>
                      {section.translation}
                    </Text>
                  </View>
                  <Text style={{ color: colors.accent, fontSize: 18 }}>
                    {isOpen ? "−" : "+"}
                  </Text>
                </Pressable>

                {isOpen && (
                  <View style={{ marginTop: spacing.sm, gap: spacing.sm }}>
                    {section.chapterGroup.detail.map((group) => {
                      const groupKey = `${section.number}-${group.number}`;
                      const groupOpen = openGroup === groupKey;
                      return (
                        <View
                          key={groupKey}
                          style={[
                            styles.groupCard,
                            { backgroundColor: colors.surfaceRaised, borderRadius: radius },
                          ]}
                        >
                          <Pressable
                            style={styles.groupCardHeader}
                            onPress={() => setOpenGroup(groupOpen ? null : groupKey)}
                          >
                            <Text style={{ color: colors.accent, fontWeight: "600", fontSize: 14 }}>
                              {group.name}
                            </Text>
                            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
                              {groupOpen ? "▲" : "▼"}
                            </Text>
                          </Pressable>

                          {groupOpen &&
                            group.chapters.detail.map((adhigaram) => (
                              <Pressable
                                key={adhigaram.number}
                                style={[styles.adhigaramCard, { backgroundColor: colors.surface }]}
                                onPress={() =>
                                  router.push({
                                    pathname: "/chapter",
                                    params: {
                                      start: String(adhigaram.start),
                                      end: String(adhigaram.end),
                                    },
                                  })
                                }
                              >
                                <Text style={{ color: colors.text, fontSize: 14, fontWeight: "500" }}>
                                  {adhigaram.name}
                                </Text>
                                <Text style={{ color: colors.textSecondary, fontSize: 12, marginTop: 2 }}>
                                  {adhigaram.translation} · Kurals {adhigaram.start}–{adhigaram.end}
                                </Text>
                              </Pressable>
                            ))}
                        </View>
                      );
                    })}
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md },
  search: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    marginBottom: spacing.md,
  },
  kuralRow: {
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  groupCard: {
    padding: spacing.sm,
  },
  groupCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: spacing.sm,
  },
  adhigaramCard: {
    borderRadius: radius - 4,
    padding: spacing.sm,
    marginTop: 6,
    marginHorizontal: 4,
  },
});