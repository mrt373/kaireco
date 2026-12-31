import { useAuth } from "@/lib/auth";
import { fetchCategorySpending } from "@/lib/goods";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

const CHART_COLORS = [
  "#C9A84C", // gold
  "#4C9AC9", // blue
  "#C94C4C", // red
  "#4CC97A", // green
  "#9A4CC9", // purple
  "#C97A4C", // orange
  "#4CC9C9", // teal
  "#C94C9A", // pink
];

type CategoryData = {
  category: string;
  total: number;
};

export default function DonutsChart() {
  const { session } = useAuth();
  const userId = session?.user?.id;
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      fetchCategorySpending(userId).then((data) => {
        setCategoryData(data);
      });
    }, [userId]),
  );

  console.log("categoryData", categoryData);

  const cx = 50,
    cy = 50; // 中心
  const r = 45; // 半径
  const startAngle = 0;
  const endAngle = Math.PI * 2 * 0.2; // 30%分
  const startAngle2 = endAngle;
  const endAngle2 = Math.PI * 2 * 0.3; // 50%分

  // 始点と終点の座標
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);

  const largeArcFlag = 0.3 > 0.5 ? 1 : 0; // 50%より大きいか？

  const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  const x3 = cx + r * Math.cos(startAngle2);
  const y3 = cy + r * Math.sin(startAngle2);
  const x4 = cx + r * Math.cos(endAngle2);
  const y4 = cy + r * Math.sin(endAngle2);

  const largeArcFlag2 = 0.5 > 0.5 ? 1 : 0; // 50%より大きいか？

  const d2 = `M ${cx} ${cy} L ${x3} ${y3} A ${r} ${r} 0 ${largeArcFlag2} 1 ${x4} ${y4} Z`;

  //   const categoryTotal = [
  //     {
  //       name: "家電",
  //       total: 200,
  //       color: CHART_COLORS[0],
  //     },
  //     {
  //       name: "美容",
  //       total: 23456,
  //       color: CHART_COLORS[1],
  //     },
  //     {
  //       name: "家具",
  //       total: 1000,
  //       color: CHART_COLORS[2],
  //     },
  //     {
  //       name: "その他",
  //       total: 12345,
  //       color: CHART_COLORS[3],
  //     },
  //   ];

  return (
    <View className="flex-1 items-center bg-surface border border-border rounded-xl p-4 pb-10 ">
      <Text className="text-lg font-bold color-white">2026年の支出</Text>
      <Svg height="200" width="50%" viewBox="0 0 100 100">
        <Circle cx="50" cy="50" r="45" strokeWidth="2.5" fill="#888888" />
        <Path d={d} fill={CHART_COLORS[0]} />
        <Path d={d2} fill={CHART_COLORS[1]} />
        <Circle cx="50" cy="50" r="18" fill="#131313" />
      </Svg>
      {categoryData.map((categoryTotal) => (
        <View
          key={categoryTotal.category}
          className="flex-row items-center justify-between w-full p-2 border-b border-text-secondary"
        >
          <View className="flex-row items-center">
            <View
              className="w-3 h-3 rounded-full mr-2"
              style={{
                backgroundColor:
                  CHART_COLORS[
                    categoryData.indexOf(categoryTotal) % CHART_COLORS.length
                  ],
              }}
            />
            <Text className="text-md  text-white">
              {categoryTotal.category}
            </Text>
          </View>
          <Text className="text-lg text-white">
            {"¥ " + categoryTotal.total.toLocaleString("ja-JP")}
          </Text>
        </View>
      ))}
    </View>
  );
}
