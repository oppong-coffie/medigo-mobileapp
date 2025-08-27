import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AirbnbRating } from "react-native-ratings";

export default function RideSummaryScreen() {
  return (
    <View className="flex-1 bg-gray-50 p-5">
      {/* Success Message */}
      <View className="items-center mt-8">
        <Ionicons name="checkmark-circle" size={64} color="#22C55E" />
        <Text className="text-xl font-bold text-gray-900 mt-3">Ride Completed</Text>
        <Text className="text-sm text-gray-500 mt-1">Thanks for riding with us!</Text>
      </View>

      {/* Ride Summary Card */}
      <View className="bg-white rounded-2xl p-5 mt-6 shadow-sm">
        {/* Driver */}
        <View className="flex-row items-center mb-4">
          <Image
            source={require("../../assets/images/user/amb.webp")}
            className="w-14 h-14 rounded-full border border-gray-200"
          />
          <View className="ml-3 flex-1">
            <Text className="text-base font-semibold text-gray-900">Kofi Boamah</Text>
            <Text className="text-sm text-gray-500">Driver</Text>
          </View>
          <View className="items-end">
            <Ionicons name="car-sport" size={22} color="#2563EB" />
            <Text className="text-xs text-gray-600">GR-9234-23</Text>
          </View>
        </View>

        {/* Route */}
        <View className="border-t border-gray-100 pt-4">
          <View className="flex-row justify-between mb-2">
            <Text className="text-sm text-gray-500">Pickup</Text>
            <Text className="text-sm font-medium text-gray-800">Takoradi Market</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-sm text-gray-500">Drop-off</Text>
            <Text className="text-sm font-medium text-gray-800">Sekondi Harbour</Text>
          </View>
        </View>

        {/* Fare */}
        <View className="border-t border-gray-100 mt-4 pt-4 flex-row justify-between">
          <Text className="text-sm text-gray-500">Total Fare</Text>
          <Text className="text-lg font-bold text-gray-900">GHS 35.00</Text>
        </View>
      </View>

      {/* Rating */}
      <View className="mt-8 items-center">
        <Text className="text-base font-semibold text-gray-900">Rate Your Driver</Text>
        <AirbnbRating
          count={5}
          defaultRating={0}
          size={28}
          showRating={false}
          selectedColor="#FACC15"
        />
      </View>

      {/* Action Buttons */}
      <View className="mt-auto mb-6">
        <TouchableOpacity className="bg-blue-600 py-4 rounded-xl">
          <Text className="text-center text-white font-semibold">Submit Rating</Text>
        </TouchableOpacity>

        <TouchableOpacity className="mt-3 border border-gray-300 py-4 rounded-xl">
          <Text className="text-center text-gray-800 font-semibold">Book Another Ride</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
