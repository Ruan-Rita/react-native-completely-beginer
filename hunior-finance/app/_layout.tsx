import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import '../global.css';

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false,
          headerTintColor: "#fff",
          contentStyle: { backgroundColor: "#f5f5f5" },
        }}
        >
        <Stack.Screen name="index" options={{ title: "Loading" }} />
      </Stack>
    </SafeAreaView>
  );
}