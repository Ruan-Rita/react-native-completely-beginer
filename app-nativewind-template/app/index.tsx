import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function ScreenLoading() {
    const router = useRouter();

    setTimeout(() => {
        router.replace('/(stack)')
    }, 3000);

    return (
        <View>
            <Text>🏠Loadingss</Text>
            <TouchableOpacity onPress={() =>router.replace('/(stack)')}>
                <Text>
                    Click here
                </Text>
            </TouchableOpacity>
        </View>
    );
}