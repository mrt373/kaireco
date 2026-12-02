import TotalCard from "@/components/TotalCard";
import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Records() {
  const { total, currency, breakdown } = useLocalSearchParams<{
    total: string;
    currency: string;
    breakdown: string;
  }>();

  return (
    <SafeAreaView className="flex-1 bg-background px-4">
      <View className="flex-row items-center px-4 pt-4 pb-2">
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={12}
          className="w-8 active:opacity-70"
        >
          <MaterialIcons name="chevron-left" size={28} color="#C9A84C" />
        </Pressable>
        <Text className="flex-1 text-center text-text-primary text-lg font-bold">
          {"レコード"}
        </Text>
        <View className="w-8" />
      </View>
      <TotalCard
        displayTotal={total ? parseFloat(total) : 0}
        selectedCurrency={currency}
        totalByCountry={breakdown ? JSON.parse(breakdown) : {}}
      />
    </SafeAreaView>
  );
}
