import { Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
export default function DonutsChart() {
  const cx = 50,
    cy = 50; // 中心
  const r = 45; // 半径
  const startAngle = 0;
  const endAngle = Math.PI * 2 * 0.3; // 30%分

  // 始点と終点の座標
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);

  const largeArcFlag = 0.3 > 0.5 ? 1 : 0; // 50%より大きいか？

  const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

  const categoryTotal = [
    {
      name: "家電",
      total: 200,
      color: "#C9A84C",
    },
    {
      name: "美容",
      total: 23456,
      color: "#ff69b4",
    },
    {
      name: "家具",
      total: 1000,
      color: "#00FF00",
    },
    {
      name: "その他",
      total: 12345,
      color: "#FF6347",
    },
  ];
  return (
    <View className="flex-1 items-center bg-surface border border-border rounded-xl p-4 pb-10 ">
      <Svg height="200" width="50%" viewBox="0 0 100 100">
        <Circle cx="50" cy="50" r="43" strokeWidth="2.5" fill="#888888" />
        <Path d={d} fill="#C9A84C" />
        <Circle cx="50" cy="50" r="18" fill="#131313" />
      </Svg>
      {categoryTotal.map((category) => (
        <View
          key={category.name}
          className="flex-row items-center justify-between w-full p-2 border-b border-text-secondary"
        >
          <View className="flex-row items-center">
            <View
              className="w-5 h-5 rounded-full mr-2"
              style={{ backgroundColor: category.color }}
            />
            <Text className="text-md  color-white">{category.name}</Text>
          </View>
          <Text className="text-lg color-white">{"¥ " + category.total}</Text>
        </View>
      ))}
    </View>
  );
}
