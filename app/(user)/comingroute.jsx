import React, { Component } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

export class FindRider extends Component {
  render() {
    return (
        <View className="flex-1 bg-white p-4 mt-9">

        {/* Destination & ETA */}
        <View className="flex-row items-center bg-white shadow-lg rounded-xl px-4 py-3 mb-4 border border-gray-200">
          <View className="bg-red-100 p-3 rounded-full">
            <Ionicons name="location-sharp" size={24} color="#DC2626" />
          </View>
          <View className="ml-3">
            <Text className="text-lg font-semibold text-gray-900">37 Military Hospital</Text>
            <Text className="text-sm text-green-600 font-medium">🚗 Arriving in 3 mins</Text>
          </View>
        </View>
      
        {/* Map */}
        <Image
          source={require('../../assets/images/user/map2.png')}
          className="w-full h-96 mb-4 rounded-xl shadow-md"
          resizeMode="cover"
        />
      
        {/* Rider Info Card */}
        <View className="bg-white border border-gray-200 rounded-xl p-4 shadow-md mt-6">
      
          <View className="flex-row items-center">
            {/* Rider Image */}
            <Image
              source={require('../../assets/images/user/amb.webp')}
              className="w-16 h-16 rounded-full mr-4 border border-gray-300"
              resizeMode="cover"
            />
      
            {/* Rider Details */}
            <View className="flex-1">
              <Text className="text-lg font-semibold text-gray-900">Kofi Boamah</Text>
              <Text className="text-sm text-gray-500">⭐ Top-rated driver</Text>
            </View>
      
            {/* Vehicle Info */}
            <View className="items-center">
              <Ionicons name="car-sport" size={28} color="#2563EB" />
              <Text className="text-sm font-semibold text-gray-800">GR-9234-23</Text>
            </View>
          </View>
      
          {/* Divider */}
          <View className="h-px bg-gray-200 my-4" />
      
          {/* Actions */}
          <View className="flex-row justify-around">
            <TouchableOpacity className="items-center">
              <Ionicons name="chatbubble-ellipses" size={24} color="#2563EB" />
              <Text className="text-xs mt-1">Message</Text>
            </TouchableOpacity>
      
            <TouchableOpacity className="items-center">
              <Ionicons name="call" size={24} color="#16A34A" />
              <Text className="text-xs mt-1">Call</Text>
            </TouchableOpacity>
      
            <TouchableOpacity className="items-center">
              <Ionicons name="videocam" size={24} color="#DC2626" />
              <Text className="text-xs mt-1">Video</Text>
            </TouchableOpacity>
          </View>
        </View>
      
        {/* Cancel Button */}
        <TouchableOpacity className="bg-red-600 p-4 rounded-xl items-center shadow-lg mt-6">
          <Text className="text-white text-lg font-semibold">Cancel Ride</Text>
        </TouchableOpacity>
      
      </View>
      
    );
  }
}

export default FindRider;
