import { useAuth } from "@/lib/auth";
import { fetchUserProfile } from "@/lib/goods";
import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

type Props = {
  title: string;
};

export default function AppHeader({ title }: Props) {
  const router = useRouter();
  const { session } = useAuth();
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      fetchUserProfile(session?.user.id || "").then((data) => {
        if (isActive) setAvatarUrl(data?.avatar_url);
      });
      return () => {
        isActive = false;
      };
    }, [session]),
  );

  return (
    <View className="flex-row items-center justify-between mb-4">
      <Text className="text-text-primary text-3xl font-bold">{title}</Text>
      <Pressable
        onPress={() => router.push("/profile")}
        accessibilityRole="button"
        accessibilityLabel="Account"
        className="w-14 h-14 rounded-full overflow-hidden bg-surface border border-border items-center justify-center active:opacity-70"
      >
        {avatarUrl ? (
          <Image
            source={{ uri: avatarUrl }}
            style={{ width: 56, height: 56 }}
          />
        ) : (
          <MaterialIcons name="person" size={22} color="#C9A84C" />
        )}
      </Pressable>
    </View>
  );
}
