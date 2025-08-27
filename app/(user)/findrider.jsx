import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from "react-native-maps";
import * as Location from "expo-location";
import { useLocalSearchParams } from "expo-router";


// Example drivers
const drivers = [
  { id: 1, latitude: 5.6100, longitude: -0.2000, name: "Driver 1" },
  { id: 2, latitude: 5.6150, longitude: -0.2100, name: "Driver 2" },
  { id: 3, latitude: 5.6200, longitude: -0.1950, name: "Driver 3" },
];

export default function FindRider(route) {
  const [userLocation, setUserLocation] = useState(null);
  const [nearestDriver, setNearestDriver] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);
  console.log(pickup, destination);
  const { pickup, destination } = useLocalSearchParams();

  const pickupCoords = pickup ? JSON.parse(pickup) : null;
  const destinationCoords = destination ? JSON.parse(destination) : null;
  // Get user location
  useEffect(() => {
    setUserLocation(pickupCoords);
  }, []);

  // Find nearest driver + fetch route
  useEffect(() => {
    if (userLocation) {
      let nearest = drivers.reduce((prev, curr) => {
        const prevDist = getDistance(userLocation, prev);
        const currDist = getDistance(userLocation, curr);
        return currDist < prevDist ? curr : prev;
      });
      setNearestDriver(nearest);
      fetchRoute(userLocation, nearest);
    }
  }, [userLocation]);

  // Haversine formula
  const getDistance = (loc1, loc2) => {
    const R = 6371; // km
    const dLat = deg2rad(loc2.latitude - loc1.latitude);
    const dLon = deg2rad(loc2.longitude - loc1.longitude);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(deg2rad(loc1.latitude)) *
        Math.cos(deg2rad(loc2.latitude)) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const deg2rad = (deg) => deg * (Math.PI / 180);

  // Fetch route from Google Directions API
  const fetchRoute = async (start, end) => {
    const API_KEY = "AIzaSyBcDKi6gdb-9X1ii7rAJF_fGMIQwi1B-yE"; // Replace with your key
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${start.latitude},${start.longitude}&destination=${end.latitude},${end.longitude}&key=${API_KEY}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.routes.length) {
        const points = decodePolyline(data.routes[0].overview_polyline.points);
        setRouteCoords(points);
        setRouteInfo({
          distance: data.routes[0].legs[0].distance.text,
          duration: data.routes[0].legs[0].duration.text,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Decode Google polyline
  const decodePolyline = (t) => {
    let points = [];
    let index = 0,
      lat = 0,
      lng = 0;

    while (index < t.length) {
      let b,
        shift = 0,
        result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlat = result & 1 ? ~(result >> 1) : result >> 1;
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = t.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlng = result & 1 ? ~(result >> 1) : result >> 1;
      lng += dlng;

      points.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
    }
    return points;
  };

  if (!userLocation) return <Text>Loading user location...</Text>;

  return (
    <View className="flex-1 bg-white p-4 mt-9">
    <View>
      <Text>
        Pickup: {pickupCoords.latitude}, {pickupCoords.longitude}
      </Text>
      <Text>
        Destination: {destinationCoords.latitude}, {destinationCoords.longitude}
      </Text>
    </View>
          {/* Destination */}
      <View className="flex-row justify-center items-center mb-3 border p-2 rounded">
        <Ionicons name="location-sharp" size={22} color="#DC2626" />
        <Text className="ml-2 text-lg font-semibold text-gray-800">
          🏥 37 Military Hospital
        </Text>
      </View>

      {/* Map */}
      <View style={styles.container}>
        <MapView
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          initialRegion={{
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          <Marker coordinate={userLocation} title="You" pinColor="blue" />
          {drivers.map((driver) => (
            <Marker
              key={driver.id}
              coordinate={{
                latitude: driver.latitude,
                longitude: driver.longitude,
              }}
              title={driver.name}
              pinColor={driver.id === nearestDriver?.id ? "green" : "red"}
            />
          ))}

          {routeCoords.length > 0 && (
            <Polyline coordinates={routeCoords} strokeWidth={4} strokeColor="blue" />
          )}
        </MapView>

        {/* {routeInfo && (
          <View style={styles.info}>
            <Text>Nearest Driver: {nearestDriver.name}</Text>
            <Text>Distance: {routeInfo.distance}</Text>
            <Text>Estimated Time: {routeInfo.duration}</Text>
          </View>
        )} */}
      </View>

      {/* Rider Info */}
      <View className="border border-gray-200 p-3 mt-10">
        <View className="flex-row items-center bg-gray-50 p-4 rounded-xl shadow-sm mb-3">
          <Image
            source={require("../../assets/images/user/amb.webp")}
            className="w-16 h-16 rounded-full mr-4"
            resizeMode="cover"
          />
          {/* <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-900">Comfolt</Text>
            <Text className="text-sm text-gray-500">⏱️ 3 mins away</Text>
          </View> */}
              {routeInfo && (
          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-900"> Driver: {nearestDriver.name}</Text>
            <Text className="text-sm text-gray-500">Distance: {routeInfo.distance}</Text>
            <Text className="text-sm text-gray-500">⏱️ {routeInfo.duration}</Text>
          </View>
        )}
          <View>
            <Text className="text-base font-semibold text-green-600">GHC39</Text>
            <Text className="text-sm text-gray-500 line-through">GHC79</Text>
          </View>
        </View>

        {/* Payment Method */}
        <View className="flex-row items-center justify-between p-4 border border-gray-200 rounded-xl mb-4">
          <View className="flex-row items-center">
            <MaterialIcons name="payment" size={20} color="#2563EB" />
            <Text className="ml-2 text-gray-700 font-medium">
              💵 Pay On Delivery
            </Text>
          </View>
          <Text className="text-gray-600">Cash</Text>
        </View>

        {/* Select Ride Button */}
        <TouchableOpacity className="bg-blue-600 p-4 rounded-xl items-center shadow-lg">
          <Text className="text-white text-lg font-semibold">✅ Confirm Ride</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  info: {
    position: "absolute",
    bottom: 20,
    left: 10,
    right: 10,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
    elevation: 5,
  },
});
