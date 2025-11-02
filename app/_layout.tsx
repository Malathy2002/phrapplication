import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack, router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useCallback } from "react";
import { AppState } from "react-native";
import "react-native-reanimated";
import { PaperProvider } from "react-native-paper";
import { useColorScheme } from "@/hooks/useColorScheme";
import { checkAuthState } from "../services/auth";

// Prevent the splash screen from auto-hiding before assets and auth check
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  // Handle authentication check and navigation
  const handleAuthCheck = useCallback(async () => {
    try {
      const authState = await checkAuthState();
      if (authState && authState.userType) {
        router.replace(`/(${authState.userType})/`);
      } else {
        router.replace("/(auth)/login");
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      router.replace("/(auth)/login");
    } finally {
      if (loaded) {
        await SplashScreen.hideAsync();
      }
    }
  }, [loaded]);

  useEffect(() => {
    // Initial auth check when fonts are loaded
    if (loaded) {
      handleAuthCheck();
    }

    // Re-check auth state when app resumes from background
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (nextAppState === "active" && loaded) {
        handleAuthCheck();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [loaded, handleAuthCheck]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <PaperProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(doctor)" />
          <Stack.Screen name="(patient)" />
        </Stack>
      </PaperProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
