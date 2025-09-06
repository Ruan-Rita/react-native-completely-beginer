import { Tabs } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Text, View } from "react-native";

export default function RootLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: "#1e1e1e" },
          headerTintColor: "#fff",
          tabBarActiveTintColor: 'red',
          headerShown: false,
        }}
      >
        <Tabs.Screen name="index" options={{ title: "HOMER" }} />
        <Tabs.Screen name="(tabs)/profile" options={{ title: "Perfil" }} />
        <Tabs.Screen name="(tabs)/details" options={{ title: "Details" }} />
        {/* <Tabs.Screen
          name="(tabs)/(drawer)"
          options={{
            href: null,
          }}
        /> */}
      </Tabs>
    </View>
  );
}