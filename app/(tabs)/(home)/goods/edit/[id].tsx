import { currencies } from "@/app/(tabs)/add";
import ExchangeRateInput from "@/components/ExchangeRateInput";
import ItemImagePicker from "@/components/ItemImagePicker";
import { fetchGoodsById } from "@/lib/goods";
import useTags from "@/lib/hooks/useTags";
import { supabase } from "@/lib/supabase";
import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GoodsEditScreen() {
  const { t } = useTranslation();
  const [editTitle, setEditTitle] = useState("");
  const [editValue, setEditValue] = useState("");
  const [editText, setEditText] = useState("");
  const [editImage, setEditImage] = useState<string | null>(null);
  const [upDateImage, setUpDateImage] = useState(false);
  const [newImageUrl, setImageUrl] = useState<string | null>(null);
  const [currency, setCurrency] = useState("");
  const [exchangeRate, setExchangeRate] = useState("");
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tags, selectedTags, setSelectedTags, toggleTag } = useTags();

  useEffect(() => {
    let isActive = true;
    fetchGoodsById(id).then((data) => {
      if (isActive) {
        setEditTitle(data?.title || "");
        setEditValue(data?.price?.toString() || "0.00");
        setEditText(data?.text || "");
        setSelectedTags(data?.tags || []);
        setEditImage(data?.images?.[0] || null);
        setCurrency(data?.currency || "JPY");
        setExchangeRate(
          data && data.currency !== "JPY" ? String(data.exchange_rate) : "",
        );
      }
    });

    return () => {
      isActive = false;
    };
  }, [id, setSelectedTags]);

  const handleUpdate = async () => {
    const rate = currency === "JPY" ? 1 : parseFloat(exchangeRate);
    if (!(rate > 0)) {
      Alert.alert(t("add.exchangeRate"), t("add.exchangeRateRequired"));
      return;
    }
    try {
      const { error: EditError } = await supabase
        .from("goods")
        .update({
          title: editTitle,
          price: parseFloat(editValue) || 0,
          text: editText,
          images: newImageUrl ? [newImageUrl] : editImage ? [editImage] : [],
          currency,
          exchange_rate: rate,
        })
        .eq("goods_id", id)
        .select("goods_id");

      if (EditError) throw EditError;

      const { error: tagsError } = await supabase
        .from("goods_tags")
        .delete()
        .eq("goods_id", id);

      if (tagsError) throw tagsError;

      const tagRows = tags
        .filter((tag) => selectedTags.includes(tag.tag_name))
        .map((tag) => ({ goods_id: id, tag_id: tag.tag_id }));

      if (tagRows.length > 0) {
        const { error: newTagsError } = await supabase
          .from("goods_tags")
          .upsert(tagRows, {
            onConflict: "goods_id,tag_id",
          });

        if (newTagsError) throw newTagsError;
      }

      alert(t("edit.updated"));
      router.back();
    } catch (error) {
      console.log("NG", error);
    }
  };

  const onClickUploadImage = () => {
    setUpDateImage(!upDateImage);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        className="flex-1 bg-background px-4"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View className="flex-row items-center px-4 pt-4 pb-2">
          <TouchableOpacity
            onPress={() => router.back()}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            className="p-2 -ml-2"
          >
            <MaterialIcons name="arrow-back" size={24} color="#F5F0E8" />
          </TouchableOpacity>
          <Text className="text-text-primary text-lg font-bold ml-2">
            {t("edit.title")}
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          <ItemImagePicker
            imageUrl={null}
            onImageChange={(url: string) => {
              setImageUrl(url);
            }}
            isOpen={upDateImage}
            isClosing={() => setUpDateImage(false)}
          />
          <View className="mx-4 rounded-xl overflow-hidden mb-5">
            <Image
              source={{ uri: newImageUrl || editImage || "" }}
              style={{ width: "100%", height: 224 }}
              className="w-full h-56"
              contentFit="cover"
              transition={1000}
            />
          </View>

          <Pressable
            onPress={onClickUploadImage}
            className="flex-1 mt-3 py-3 mb-8 justify-center rounded-xl border border-border  bg-surface items-center active:opacity-70 w-1/2 self-center"
          >
            <Text className="text-gold-muted-2 font-semibold flex align-middle  ">
              {t("add.changePhoto")}
            </Text>
          </Pressable>

          <Text className="text-gold text-xs uppercase tracking-widest mb-2">
            {t("add.itemTitle")}
          </Text>

          <View className="bg-surface border border-border rounded-xl px-4 py-3 mb-5">
            <TextInput
              className="text-text-primary text-sm"
              placeholder={editTitle || t("add.itemPlaceholder")}
              placeholderTextColor="#555555"
              value={editTitle}
              onChangeText={setEditTitle}
            />
          </View>

          <Text className="text-gold text-xs uppercase tracking-widest mb-2">
            {t("add.acquisitionValue")}
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-5">
            {currencies.map((curr) => (
              <Pressable
                key={curr}
                onPress={() => {
                    if (curr !== currency) setExchangeRate("");
                    setCurrency(curr);
                  }}
                className={`px-4 py-2 rounded-full border ${
                  currency === curr
                    ? "bg-gold border-gold"
                    : "bg-surface border-border"
                }`}
              >
                <Text
                  className={`text-sm ${
                    currency === curr
                      ? "text-black font-bold"
                      : "text-text-secondary"
                  }`}
                >
                  {curr}
                </Text>
              </Pressable>
            ))}
          </View>
          <View className="bg-surface border border-border rounded-xl px-4 py-3 mb-5 flex-row items-center">
            <Text className="text-text-secondary mr-2">
              {currency === "USD" ? "$" : "¥"}
            </Text>
            <TextInput
              className="text-text-primary text-sm flex-1"
              placeholder="0.00"
              placeholderTextColor="#555555"
              keyboardType="decimal-pad"
              value={editValue}
              onChangeText={setEditValue}
            />
          </View>

          <ExchangeRateInput
              currency={currency}
              value={exchangeRate}
              onChange={setExchangeRate}
            />

          <Text className="text-gold text-xs uppercase tracking-widest mb-2">
            {t("add.category")}
          </Text>
          <View className="flex-row flex-wrap gap-2 mb-5">
            {tags.map((tag) => (
              <Pressable
                key={tag.tag_id}
                onPress={() => toggleTag(tag.tag_name)}
                className={`px-4 py-2 rounded-full border ${
                  selectedTags.includes(tag.tag_name)
                    ? "bg-gold border-gold"
                    : "bg-surface border-border"
                }`}
              >
                <Text
                  className={`text-sm ${
                    selectedTags.includes(tag.tag_name)
                      ? "text-black font-bold"
                      : "text-text-secondary"
                  }`}
                >
                  {tag.tag_name}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text className="text-gold text-xs uppercase tracking-widest mb-2">
            {t("add.intentReflection")}
          </Text>
          <View className="bg-surface border border-border rounded-xl px-4 py-3">
            <TextInput
              className="text-text-primary text-sm"
              placeholder={t("add.notePlaceholder")}
              placeholderTextColor="#555555"
              numberOfLines={4}
              scrollEnabled={false}
              textAlignVertical="top"
              value={editText}
              onChangeText={setEditText}
              style={{ minHeight: 100 }}
            />
          </View>
        </ScrollView>

        <View className="absolute bottom-0 left-0 right-0 flex-row gap-3 px-4 py-4 bg-background border-t border-border">
          <Pressable
            onPress={() => router.back()}
            className="flex-1 py-4 rounded-xl border border-border items-center active:opacity-70"
          >
            <Text className="text-text-primary font-semibold">
              {t("add.cancel")}
            </Text>
          </Pressable>
          <Pressable
            onPress={handleUpdate}
            className="flex-1 py-4 rounded-xl bg-gold items-center active:opacity-70"
          >
            <Text className="text-black font-bold">{t("add.updateItem")}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
