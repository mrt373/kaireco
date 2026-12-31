import { useTranslation } from "react-i18next";
import { Pressable, Text } from "react-native";

type Props = {
  total: number;
  onPress?: () => void; // ホーム画面でタップして遷移するため
};

export default function TotalCard({ total, onPress }: Props) {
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
        {"¥" + total.toLocaleString("ja-JP")}
      </Text>
    </Pressable>
  );
}
