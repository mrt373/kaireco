import DonutsChart from "@/components/DonutsChart";
import { useAuth } from "@/lib/auth";
import { getCurrentCurrency } from "@/lib/exchange";
import { fetchYearlySpending } from "@/lib/goods";
import { MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { G, Line, Rect, Text as SvgText } from "react-native-svg";

export default function Records() {
  type YearlySpending = {
    currency: string;
    year: number;
    total: number;
  };

  const { session } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [yearlyTotalValue, setYearlyTotalValue] = useState<YearlySpending[]>(
    [],
  );
  const [currencyRates, setCurrencyRates] = useState<Record<string, number>>(
    {},
  );
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const userId = session?.user?.id;
  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      let isActive = true;
      setIsLoading(true);
      Promise.all([
        fetchYearlySpending(userId),
        getCurrentCurrency("USD", ["JPY"]),
      ])
        .then(([yearlySpendingData, currencyRates]) => {
          if (isActive) setYearlyTotalValue(yearlySpendingData);
          if (isActive) setCurrencyRates(currencyRates);
        })
        .finally(() => {
          if (isActive) setIsLoading(false);
        });
      return () => {
        isActive = false;
      };
    }, [userId]),
  );

  const totalInJPY = Math.round(
    yearlyTotalValue.reduce((sum, item) => {
      if (item.currency === "JPY") {
        return sum + item.total;
      } else {
        return sum + item.total * (currencyRates["JPY"] ?? 1);
      }
    }, 0),
  );
  console.log(currencyRates, "currencyRates");
  const yearlyDataForChart = yearlyTotalValue.reduce<Record<number, number>>(
    (accumulator, item) => {
      if (!accumulator[item.year]) {
        accumulator[item.year] = 0;
      }
      // 現在の商品の価格を、そのカテゴリの合計値に加算します。
      accumulator[item.year] += Math.round(
        item.total *
          (item.currency === "USD" ? (currencyRates["JPY"] ?? 1) : 1),
      );
      return accumulator;
    },
    {},
  );
  const maxValue =
    Math.ceil(Math.max(...Object.values(yearlyDataForChart)) / 1000) * 1000;
  console.log("maxValue", maxValue);

  console.log("yearlyDataForChart", yearlyDataForChart);

  const handleYearPress = (year: number) => {
    setSelectedYear(year === selectedYear ? null : year);
  };

  return (
    <SafeAreaView className="flex-1 bg-background px-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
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

        <View className="bg-surface border border-border rounded-xl p-4 mb-5 items-center mt-5">
          <Text className="text-text-secondary text-xs uppercase tracking-widest mb-2">
            2026年の支出合計
          </Text>
          <Text className="text-3xl font-bold mb-2 text-text-primary">
            {isLoading
              ? "読み込み中..."
              : `¥` +
                (totalInJPY > 0 ? totalInJPY.toLocaleString("ja-JP") : "0")}
          </Text>
        </View>

        <View className="bg-surface border border-border rounded-xl p-4 mb-5  mt-5">
          <Svg width={350} height={220}>
            <Line
              x1={50}
              y1={0}
              x2={50}
              y2={180}
              stroke="#555"
              strokeWidth={1}
            />
            <Line
              x1={50}
              y1={180}
              x2={340}
              y2={180}
              stroke="#555"
              strokeWidth={1}
            />

            {Object.entries(yearlyDataForChart).map(([year, total], index) => {
              const x = 70 + index * 55;
              const height = maxValue > 0 ? (total / maxValue) * 150 : 0;
              return (
                <G key={year}>
                  <Rect
                    x={x}
                    y={180 - height}
                    width={35}
                    height={height}
                    fill="#C9A84C"
                    onPressIn={() => {
                      handleYearPress(parseInt(year));
                    }}
                    onPressOut={() => {
                      setSelectedYear(null);
                    }}
                  />

                  <SvgText
                    x={x + 17.5}
                    y={180 - height - 10}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize={10}
                  >
                    {selectedYear === Number(year)
                      ? total > 0
                        ? total.toLocaleString("ja-JP")
                        : ""
                      : ""}
                  </SvgText>
                  <SvgText
                    x={x + 17.5}
                    y={200}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize={10}
                  >
                    {year}
                  </SvgText>
                </G>
              );
            })}
            {/* 金額ラベル */}
            <SvgText
              x={30}
              y={25}
              textAnchor="middle"
              fill="#999"
              fontSize={10}
            >
              {maxValue > 0 ? maxValue.toLocaleString("ja-JP") : "0"}
            </SvgText>
            <SvgText
              x={30}
              y={85}
              textAnchor="middle"
              fill="#999"
              fontSize={10}
            >
              {maxValue > 0
                ? (
                    Math.ceil(((maxValue / 3) * 2) / 1000) * 1000
                  ).toLocaleString("ja-JP")
                : "0"}
            </SvgText>
            <SvgText
              x={30}
              y={145}
              textAnchor="middle"
              fill="#999"
              fontSize={10}
            >
              {maxValue > 0
                ? (Math.ceil(maxValue / 3 / 1000) * 1000).toLocaleString(
                    "ja-JP",
                  )
                : "0"}
            </SvgText>
          </Svg>
        </View>
        <DonutsChart />
      </ScrollView>
    </SafeAreaView>
  );
}
