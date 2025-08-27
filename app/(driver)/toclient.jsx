import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";

const DriverToClient = () => {
  const [driverLocation, setDriverLocation] = useState(null);
  const [clientLocation, setClientLocation] = useState({
    latitude: 5.560014,
    longitude: -0.205744,
  });
  const [routeCoords, setRouteCoords] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission denied");
        return;
      }

      // Watch driver location
      Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          distanceInterval: 10,
        },
        (loc) => {
          const current = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
          };
          setDriverLocation(current);

          // Fetch live route to client
          fetchRoute(current, clientLocation);
        }
      );
    })();
  }, []);

  // Fetch driving route from Google Directions API
  const fetchRoute = async (start, end) => {
    const API_KEY = "AIzaSyBcDKi6gdb-9X1ii7rAJF_fGMIQwi1B-yE"; // Replace with your key
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${start.latitude},${start.longitude}&destination=${end.latitude},${end.longitude}&mode=driving&key=${API_KEY}`;
    
    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.routes.length > 0) {
        const points = decodePolyline(data.routes[0].overview_polyline.points);

        setRouteCoords(points);
        setRouteInfo({
          distance: data.routes[0].legs[0].distance.text,
          duration: data.routes[0].legs[0].duration.text,
        });
      } else {
        console.log("No routes found");
      }
    } catch (err) {
      console.log("Route fetch error:", err);
    }
  };

  // Polyline decoder
  const decodePolyline = (t) => {
    let points = [];
    let index = 0, lat = 0, lng = 0;

    while (index < t.length) {
      let b, shift = 0, result = 0;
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

  return (
    <View style={{ flex: 1 }}>
      <Text>Drivingto Pickup</Text>
      {driverLocation ? (
        <MapView
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          initialRegion={{
            latitude: driverLocation.latitude,
            longitude: driverLocation.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          {/* Driver Marker */}
          <Marker coordinate={driverLocation} title="Driver" pinColor="blue" />
          
          {/* Client Marker */}
          <Marker coordinate={clientLocation} title="Client" pinColor="green" />
          
          {/* Driving Route */}
          {routeCoords.length > 0 && (
            <Polyline
              coordinates={routeCoords}
              strokeWidth={5}
              strokeColor="blue"
            />
          )}
        </MapView>
      ) : (
        <Text style={{ textAlign: "center", marginTop: 20 }}>Locating driver...</Text>
      )}

      <View>
        Clien : Client 1
        Distance: 2km
        Time: 12 mins
      </View>
      <View>
        <Text>Call</Text>
        <Text>Video Call</Text>
        <Text>Message</Text>
      </View>
      <Text>Cancel</Text>

     
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  routeInfo: {
    position: "absolute",
    bottom: 20,
    left: 20,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
    elevation: 5,
  },
});

export default DriverToClient;
