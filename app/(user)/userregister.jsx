import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import axios from "axios";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleRegister = async () => {
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(" https://2e0e68f06fba.ngrok-free.app/auth/user-register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      console.log("Registration success:", res.data);

      alert("Account created successfully!");
      router.replace("/(user)/userlogin"); // Go back to login
    } catch (err) {
      console.error("Registration failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white">
      <View className="flex-1 justify-center px-6 py-10">
        {/* Header */}
        <Text className="text-3xl font-bold text-center text-blue-900 mb-8">
          Create Account
        </Text>

        {/* Name */}
        <TextInput
          placeholder="Full Name"
          value={form.name}
          onChangeText={(t) => handleChange("name", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-4"
        />

        {/* Email */}
        <TextInput
          placeholder="Email Address"
          keyboardType="email-address"
          autoCapitalize="none"
          value={form.email}
          onChangeText={(t) => handleChange("email", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-4"
        />

        {/* Phone */}
        <TextInput
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={form.phone}
          onChangeText={(t) => handleChange("phone", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-4"
        />

        {/* Password */}
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={form.password}
          onChangeText={(t) => handleChange("password", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-4"
        />

        {/* Confirm Password */}
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          value={form.confirmPassword}
          onChangeText={(t) => handleChange("confirmPassword", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-6"
        />

        {/* Register Button */}
        <TouchableOpacity
          onPress={handleRegister}
          className="bg-blue-900 py-4 rounded-2xl mb-4"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Register
          </Text>
        </TouchableOpacity>

        {/* Link to Login */}
        <TouchableOpacity onPress={() => router.push("/userlogin")}>
          <Text className="text-center text-gray-600">
            Already have an account?{" "}
            <Text className="text-blue-900 font-semibold">Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
