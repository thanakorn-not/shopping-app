import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";

const ProductDetail = ({ route, navigation }: any) => {
  const { item } = route.params;

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="bg-white">
        <Image
          className="w-full h-80"
          source={{ uri: item.image }}
          resizeMode="cover"
        />
      </View>

      <View className="p-6">

        <Text className="text-3xl font-bold text-gray-800 mb-3">
          {item.name}
        </Text>

        <Text className="text-4xl font-bold text-blue-600 mb-4">
          {item.price}
        </Text>

        <View className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-200">
          <View className="flex-row items-center">
            <Text className="text-2xl mr-2">ℹ️</Text>
            <View>
              <Text className="text-blue-700 font-bold text-base">
                รายละเอียดสินค้า
              </Text>
              <Text className="text-blue-600 text-sm">
                {item.description}
              </Text>
            </View>
          </View>
        </View>

        </View>
    </ScrollView>
  );
};

export default ProductDetail;
