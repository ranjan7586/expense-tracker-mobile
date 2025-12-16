import { Redirect, Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      <Stack.Screen
        name="add-expense"
        options={{
          presentation: "modal",
          title: "Add Expense",
        }}
      />
    </Stack>
  );
}
