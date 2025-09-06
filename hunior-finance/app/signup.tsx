import { useRouter } from "expo-router";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Signup() {
    const router = useRouter();

    function redirect(path: string) {
        router.replace(path)
    }

    return (
        <View className="bg-violet-300 flex-1 justify-center items-center">
            <Text className="color-white font-bold text-4xl">Signup</Text>
            <TextInput
                placeholder="Enter your name"
                className="w-72 border border-gray-400 rounded-lg px-3 mt-5 bg-white"
                autoCapitalize="words"
            />
            <TextInput
                placeholder="Enter your CPF"
                className="w-72 border border-gray-400 rounded-lg px-3 mt-2 bg-white"
                keyboardType="numeric"
                maxLength={14}
            />
            <TextInput
                placeholder="Enter your email"
                className="w-72 border border-gray-400 rounded-lg px-3 mt-2 bg-white"
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Enter your password"
                className="w-72 border border-gray-400 rounded-lg px-3 mt-2 bg-white"
                secureTextEntry={true}
            />
            <TouchableOpacity onPress={() => redirect('/')}>
                <View className="w-72 bg-blue-900 rounded-lg px-6 py-3 mt-6 shadow-lg">
                    <Text className="color-white font-bold text-lg text-center">Register</Text>
                </View>
            </TouchableOpacity>
            <View className="mt-10 flex-row gap-2">
                <Text className="color-gray-100">Do you have a login?</Text>
                <TouchableOpacity onPress={() => redirect('/')}>
                    <Text className="color-blue-900 font-bold">Sign in</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}