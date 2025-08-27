import { Link } from "expo-router";
import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";



export default function Toclient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View className="flex-1 justify-center bg-gray-100 px-6">
      {/* Title */}
      <Text className="text-3xl font-bold text-center text-gray-800 mb-2">
        Welcome Back 🚘🧑‍✈️
      </Text>
      <Text className="text-lg text-center text-gray-500 mb-8">
        Login to see Orders
      </Text>

      {/* Email Input */}
      <TextInput
        className="w-full h-12 border border-gray-300 rounded-xl px-4 mb-4 bg-white"
        placeholder="Email or Phone"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      {/* Password Input */}
      <TextInput
        className="w-full h-12 border border-gray-300 rounded-xl px-4 mb-6 bg-white"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Login Button */}
      <TouchableOpacity className="bg-blue-600 py-3 rounded-xl mb-5">
        <Text className="text-white text-lg font-semibold text-center">
          Login
        </Text>
      </TouchableOpacity>

      {/* Links */}
      <View className="items-center space-y-2">
      <TouchableOpacity onPress={() => router.replace("/(user)")}>
      <Text className="text-green-600 font-semibold">Login as Client</Text>
    </TouchableOpacity>
      </View>

      {/* Register link */}
      <View className="mt-8 items-center">
        <Text className="text-gray-500">
          Don’t have an account?{" "}
          <Link href="/(driver)/driverregister">
            <Text className="text-purple-600 font-bold">Sign Up</Text>
          </Link>
        </Text>
      </View>
    </View>
  );
}
