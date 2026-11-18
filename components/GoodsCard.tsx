import { Goods } from "@/types/goods";
import { useRouter } from "expo-router";
import { Image, Pressable } from "react-native";

type Props = { item: Goods };

export default function GoodsCard({ item }: Props) {
  const router = useRouter();

  return (
    <Pressable
      className="bg-surface border border-border overflow-hidden active:opacity-70 w-1/3"
      onPress={() => router.push(`/goods/${item.goods_id}`)}
    >
      <Image
        source={{ uri: item.images[0] }}
        className="w-full h-40"
        resizeMode="cover"
      />
    </Pressable>
  );
}
