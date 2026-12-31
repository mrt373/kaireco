import { Goods } from "@/types/goods";

// 購入時のレートで円に換算して表示する
export function formatYen(item: Pick<Goods, "price" | "exchange_rate">) {
  return `¥ ${Math.round(item.price * item.exchange_rate).toLocaleString("ja-JP")}`;
}
