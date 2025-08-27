import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import * as Location from "expo-location";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function RideBookingScreen() {
  const [user, setUser] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await AsyncStorage.getItem("userDetails");
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (err) {
        console.error("Failed to load user:", err);
      }
    };
    loadUser();
  }, []);
  const handleLogout = async () => {
    await AsyncStorage.removeItem("userDetails");
    router.replace("/userlogin"); // back to login
  };

  const [location, setLocation] = useState(null);
  const [destination, setDestination] = useState(null);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { label: "Accra Mall", value: { latitude: 5.6100, longitude: -0.2010 }, key: "accra_mall" },
    { label: "Kotoka Airport", value: { latitude: 5.6100, longitude: -0.2000 }, key: "kotoka_airport" },
    { label: "37 Military Hospital", value: { latitude: 5.6150, longitude: -0.2100 }, key: "military_hospital" },
    { label: "Circle", value: { latitude: 5.6200, longitude: -0.1950 }, key: "circle" },
  ]);
  

  const recentPlaces = ["Airport", "Accra Mall", "Tema Station", "Circle", "37 Military Hospital"];

  // Fetch user location
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission denied");
        return;
      }
      const userLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: userLocation.coords.latitude,
        longitude: userLocation.coords.longitude,
      });
    })();
  }, []);
  const router = useRouter();

  const handleConfirmRide = () => {

    if (!location || !destination) {
      alert("Please select a destination!");
      return;
    }
    router.push({
      pathname: "(user)/findrider",
      params: {
        pickup: JSON.stringify(location),
        destination: JSON.stringify(destination),
      },
    });  
  };

  return (
    <View className="flex-1 bg-gray-50 p-5">
      {/* Header */}
      <View className="flex-row justify-between mb-6">
        <View className="items-center">
          <Image
            source={require("../../assets/images/user/calender.avif")}
            className="w-14 h-14 rounded-full"
          />
          <Text className="text-lg font-bold text-gray-900 mt-2">Book Ahead</Text>
        </View>
        <View className="items-center">
          <Image
            source={require("../../assets/images/user/delivery.webp")}
            className="w-14 h-14 rounded-full"
          />
          <Text className="text-lg font-bold text-gray-900 mt-2">Delivery</Text>
        </View>
      </View>

      {/* Pickup Location */}
      {location ? (
        <View className="flex-row items-center bg-white rounded-xl p-4 shadow-sm mb-4">
          <Ionicons name="locate" size={22} color="#2563EB" />
          <Text className="ml-3 text-base text-gray-800">
            {`Pickup: ${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`}
          </Text>
        </View>
      ) : (
        <Text className="ml-3 text-base text-gray-400 mb-4">Fetching current location...</Text>
      )}

      {/* Destination Dropdown */}
      <View className="mb-4 z-50">
        <DropDownPicker
          open={open}
          value={destination}
          items={items}
          setOpen={setOpen}
          setValue={setDestination}
          setItems={setItems}
          placeholder="Select Destination"
          itemKey="key"  // <-- ensures unique keys

          style={{
            borderColor: "#E5E7EB",
            borderRadius: 12,
          }}
          dropDownContainerStyle={{
            borderColor: "#E5E7EB",
            borderRadius: 12,
          }}
        />
      </View>

      {/* Recent Places */}
      <View className="mb-6">
        <Text className="text-lg font-semibold text-gray-800 mb-3">Recent Places</Text>
        <FlatList
          data={recentPlaces}
          keyExtractor={(item, index) => item + index.toString()} // unique keys
          renderItem={({ item }) => (
            <TouchableOpacity
              className="bg-white p-4 rounded-lg shadow-sm mb-3 border border-gray-200"
              onPress={() => {
                const found = items.find((i) => i.label === item);
                if (found) setDestination(found.value);
              }}
            >
              <Text className="text-gray-700">{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Confirm Ride */}
      <View className="mt-auto mb-6">
        <TouchableOpacity
          className="bg-blue-600 py-4 rounded-xl"
          onPress={handleConfirmRide}
        >
          <Text className="text-center text-white font-semibold text-lg">Search Ride</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
