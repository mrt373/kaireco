import { getCurrentCurrency } from "@/lib/exchange";
import { Dispatch, SetStateAction, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Text, TextInput, View } from "react-native";

type Props = {
  currency: string;
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
};

export default function ExchangeRateInput({
  currency,
  value,
  onChange,
}: Props) {
  const { t } = useTranslation();
  const isForeign = currency !== "" && currency !== "JPY";

  useEffect(() => {
    if (!isForeign) return;
    let isActive = true;
    getCurrentCurrency(currency, ["JPY"])
      .then((rates) => {
        // 入力済みの値は上書きしない
        if (isActive) onChange((prev) => prev || String(rates.JPY));
      })
      // 取得できなくても手入力できる
      .catch((error) => console.warn(error));
    return () => {
      isActive = false;
    };
  }, [currency, isForeign, onChange]);

  if (!isForeign) return null;

  return (
    <>
      <Text className="text-gold text-xs uppercase tracking-widest mb-2">
        {t("add.exchangeRate")}
      </Text>
      <View className="bg-surface border border-border rounded-xl px-4 py-3 mb-5 flex-row items-center">
        <Text className="text-text-secondary mr-2">1 {currency} = ¥</Text>
        <TextInput
          className="text-text-primary text-sm flex-1"
          keyboardType="decimal-pad"
          value={value}
          onChangeText={onChange}
        />
      </View>
    </>
  );
}
