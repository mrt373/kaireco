import AsyncStorage from "@react-native-async-storage/async-storage";

const CACHE_TTL_MS = 12 * 60 * 60 * 1000;

type CachedRates = {
  fetchedAt: number;
  rates: Record<string, number>;
};

async function readCache(key: string): Promise<CachedRates | null> {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? (JSON.parse(value) as CachedRates) : null;
  } catch {
    return null;
  }
}

export async function getCurrentCurrency(
  currentRate: string,
  anotherRate: string[],
): Promise<Record<string, number>> {
  const cacheKey = `exchange-rates:${currentRate}`;
  const cached = await readCache(cacheKey);
  const isFresh =
    cached != null &&
    Date.now() - cached.fetchedAt < CACHE_TTL_MS &&
    anotherRate.every((currency) => currency in cached.rates);
  if (isFresh) {
    return cached.rates;
  }

  try {
    const URL = `https://api.frankfurter.app/latest?from=${currentRate}&to=${anotherRate.join(",")}`;
    // API は24時間の HTTP キャッシュを指定するので、無効にして最新のレートを取得する
    const response = await fetch(URL, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    await AsyncStorage.setItem(
      cacheKey,
      JSON.stringify({ fetchedAt: Date.now(), rates: data.rates }),
    );
    return data.rates;
  } catch (error) {
    // 取得に失敗しても、古いレートがあれば表示を続ける
    if (cached) return cached.rates;
    throw error;
  }
}
