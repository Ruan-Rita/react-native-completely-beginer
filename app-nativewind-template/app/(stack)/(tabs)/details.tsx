import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Details() {
  const router = useRouter();
  return (
    <View>
      <Text>🏠 Details Screen</Text>
      <TouchableOpacity onPress={() =>router.replace('/(stack)')}>
        <Text>
            Settings
        </Text>
      </TouchableOpacity>
    </View>
  );
}