import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="goods/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="goods/edit/[id]" options={{ headerShown: false }} />
      {/* <Stack.Screen name="profile" options={{ headerShown: false }} /> */}
      {/* <Stack.Screen name="records" options={{ headerShown: false }} /> */}
    </Stack>
  );
}
