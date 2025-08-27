import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function DriverRegister() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    licenseNumber: "",
    vehicleType: "",
    vehiclePlate: "",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleRegister = () => {
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Registering driver:", form);
    // TODO: send to backend API

    // After success → go to driver home
    router.replace("/(driver)");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white">
      <View className="flex-1 justify-center px-6 py-10">
        {/* Header */}
        <Text className="text-3xl font-bold text-center text-green-700 mb-8">
          Driver Registration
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

        {/* License Number */}
        <TextInput
          placeholder="Driver's License Number"
          value={form.licenseNumber}
          onChangeText={(t) => handleChange("licenseNumber", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-4"
        />

        {/* Vehicle Type */}
        <TextInput
          placeholder="Vehicle Type (e.g., Toyota Corolla)"
          value={form.vehicleType}
          onChangeText={(t) => handleChange("vehicleType", t)}
          className="border border-gray-300 rounded-2xl px-4 py-3 mb-4"
        />

        {/* Vehicle Plate */}
        <TextInput
          placeholder="Vehicle Plate Number"
          value={form.vehiclePlate}
          onChangeText={(t) => handleChange("vehiclePlate", t)}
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
          className="bg-green-700 py-4 rounded-2xl mb-4"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Register as Driver
          </Text>
        </TouchableOpacity>

        {/* Link to Login */}
        <TouchableOpacity onPress={() => router.push("/(driver)")}>
          <Text className="text-center text-gray-600">
            Already registered?{" "}
            <Text className="text-green-700 font-semibold">Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
