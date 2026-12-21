// app/_layout.tsx
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import React from "react";
import { BudgetProvider } from "@/context/budget-context";

export default function RootLayout() {
  return (
    <BudgetProvider>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false, animation: "none" }} />
      </SafeAreaProvider>
    </BudgetProvider>
  );
}
