import { AuthProvider } from "@/context/AuthContext";
import { Redirect, Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="add-expense"
          options={{
            presentation: "modal",
            title: "Add Expense",
          }}
        />
        <Stack.Screen name="(auth)" options={{headerShown: false}} />
      </Stack>
    </AuthProvider>
  );
}
