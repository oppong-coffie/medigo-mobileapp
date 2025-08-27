import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function RideInProgressScreen() {
  return (
    <View className="flex-1 bg-white p-4 mt-9">
      
      {/* Trip Status */}
      <View className="flex-row items-center bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
        <MaterialCommunityIcons name="steering" size={26} color="#2563EB" />
        <View className="ml-3">
          <Text className="text-lg font-semibold text-gray-900">On the way</Text>
          <Text className="text-sm text-blue-600">Arriving at destination in 12 mins</Text>
        </View>
      </View>

      {/* Map View */}
      <Image
        source={require("../../assets/images/user/map2.png")}
        className="w-full h-96 mb-4 rounded-xl shadow-md"
        resizeMode="cover"
      />

      {/* Destination Details */}
      <View className="bg-white rounded-xl shadow-md border border-gray-200 p-4 mb-4">
        <View className="flex-row items-center">
          <View className="bg-green-100 p-2 rounded-full">
            <Ionicons name="flag-sharp" size={22} color="#16A34A" />
          </View>
          <View className="ml-3">
            <Text className="text-lg font-semibold text-gray-900">Kwame Nkrumah Circle</Text>
            <Text className="text-sm text-gray-500">Expected: 10:42 AM</Text>
          </View>
        </View>
      </View>

      {/* Driver & Passenger Info */}
      <View className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
  {/* Row: Driver | Passenger */}
  <View className="flex-row items-center">
    
    {/* Driver */}
    <View className="flex-1 flex-row items-center">
      <Image
        source={require("../../assets/images/user/amb.webp")}
        className="w-10 h-10 rounded-full border border-blue-200"
      />
      <View className="ml-2">
        <Text className="text-xs text-blue-600 font-medium">Driver</Text>
        <Text className="text-sm font-semibold text-gray-900">Kofi Boamah</Text>
        <View className="flex-row items-center">
          <Ionicons name="car-sport" size={14} color="#2563EB" />
          <Text className="ml-1 text-xs text-gray-700">GR-9234-23</Text>
        </View>
      </View>
    </View>

    {/* Divider */}
    <View className="w-px bg-gray-200 h-12 mx-3" />

    {/* Passenger */}
    <View className="flex-1 flex-row items-center">
      <Image
        source={require("../../assets/images/user/amb.webp")}
        className="w-10 h-10 rounded-full border border-green-200"
      />
      <View className="ml-2">
        <Text className="text-xs text-green-600 font-medium">Passenger</Text>
        <Text className="text-sm font-semibold text-gray-900">Ata Ahenkorah</Text>
      </View>
    </View>
  </View>

  {/* Emergency Button */}
  <TouchableOpacity className="flex-row items-center justify-center bg-red-50 py-2 rounded-lg mt-3">
    <Ionicons name="alert-circle" size={16} color="#DC2626" />
    <Text className="ml-2 text-sm font-semibold text-red-600">Emergency</Text>
  </TouchableOpacity>
</View>



    </View>
  );
}
