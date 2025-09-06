import { Tabs } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Text, View, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";

// Custom Drawer Content Component
function CustomDrawerContent(props: any) {
  return (
    <View className="flex-1 bg-gray-800">
      {/* Header Section */}
      <View className="bg-gray-700 pt-12 pb-5 px-5">
        <View className="items-center">
          <View className="w-15 h-15 rounded-full bg-indigo-600 justify-center items-center mb-2.5">
            <Text className="text-2xl">👤</Text>
          </View>
          <Text className="text-white text-lg font-bold mb-1">John Doe</Text>
          <Text className="text-gray-400 text-sm">john@example.com</Text>
        </View>
      </View>

      {/* Menu Items */}
      <DrawerContentScrollView {...props} className="flex-1 pt-2.5">
        <DrawerItemList {...props} />

        {/* Custom Menu Items */}
        <TouchableOpacity className="flex-row items-center py-3 px-5 mx-2.5 rounded-lg">
          <Text className="text-xl mr-4 w-6">🏠</Text>
          <Text className="text-white text-base font-medium">Home</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center py-3 px-5 mx-2.5 rounded-lg">
          <Text className="text-xl mr-4 w-6">💰</Text>
          <Text className="text-white text-base font-medium">Finance</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center py-3 px-5 mx-2.5 rounded-lg">
          <Text className="text-xl mr-4 w-6">📊</Text>
          <Text className="text-white text-base font-medium">Analytics</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center py-3 px-5 mx-2.5 rounded-lg">
          <Text className="text-xl mr-4 w-6">⚙️</Text>
          <Text className="text-white text-base font-medium">Settings</Text>
        </TouchableOpacity>
      </DrawerContentScrollView>

      {/* Footer */}
      <View className="border-t border-gray-700 py-4 px-5">
        <TouchableOpacity className="flex-row items-center py-3 px-4 bg-red-600 rounded-lg">
          <Text className="text-xl mr-4 w-6">🚪</Text>
          <Text className="text-white text-base font-medium">Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function RootLayout() {
  return (
    <View className="flex-1">
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: "#1e1e1e" },
          headerTintColor: "#fff",
          drawerActiveTintColor: '#4F46E5',
          drawerInactiveTintColor: '#6B7280',
          drawerStyle: {
            backgroundColor: '#1F2937',
            width: 280,
          },
          headerShown: false,
        }}
      >
        <Drawer.Screen name="index" options={{ title: "Dashboard" }} />
      </Drawer>
    </View>
  );
}