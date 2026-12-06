import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

type Props = {
  displayTotal: number;
  selectedCurrency: string;
  totalByCountry: Record<string, number>;
  onPress?: () => void; // ホーム画面でタップして遷移するため
};

export default function TotalCard({
  displayTotal,
  selectedCurrency,
  totalByCountry,
  onPress,
}: Props) {
  const locale = selectedCurrency === "JPY" ? "ja-JP" : "en-US";
  const { t } = useTranslation();
  return (
    <Pressable
      className="bg-surface border border-border rounded-xl p-4 mb-5 items-center"
      onPress={onPress}
    >
      <Text className="text-text-secondary text-xs uppercase tracking-widest mb-1">
        {t("home.totalPortfolioValue")}
      </Text>
      <Text className="text-text-primary text-3xl font-bold mb-2">
        {selectedCurrency === "JPY" ? "¥" : "$"}
        {displayTotal.toLocaleString(locale, {
          minimumFractionDigits: { JPY: 0, USD: 2 }[selectedCurrency],
          maximumFractionDigits: { JPY: 0, USD: 2 }[selectedCurrency],
        })}
      </Text>

      <View className="flex-row gap-4">
        <View className="flex-row">
          <Text className="text-text-primary text-md mb-2">内訳：</Text>
        </View>
        <Text className="text-text-primary text-md mb-2">
          {"¥" +
            (totalByCountry.JPY ?? 0).toLocaleString("ja-JP", {
              minimumFractionDigits: 0,
            })}
        </Text>
        <Text className="text-text-primary text-md mb-2">/</Text>
        <Text className="text-text-primary text-md mb-2">
          {"$" +
            (totalByCountry.USD ?? 0).toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
        </Text>
      </View>
    </Pressable>
  );
}
