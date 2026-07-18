import { Stack } from "expo-router";
import { ThemeProvider } from "../src/theme";
import { FavoritesProvider } from "../src/context/FavoritesContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="kural/[number]"
            options={{ headerShown: true, title: "Kural Detail", headerBackTitle: "Back" }}
          />
          <Stack.Screen
            name="chapter"
            options={{ headerShown: true, title: "Chapter", headerBackTitle: "Back" }}
          />
        </Stack>
      </FavoritesProvider>
    </ThemeProvider>
  );
}