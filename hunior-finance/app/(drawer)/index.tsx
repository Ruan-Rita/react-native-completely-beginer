import { Text, View, TouchableOpacity } from "react-native";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";

export default function Home() {
  const navigation = useNavigation();

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TouchableOpacity
        onPress={openDrawer}
        style={{
          backgroundColor: '#1e1e1e',
          padding: 15,
          borderRadius: 8,
          marginBottom: 20
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>☰ Open Menu</Text>
      </TouchableOpacity>
      <Text>🏠 Home Screen</Text>
    </View>
  );
}