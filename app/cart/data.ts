// 假資料：購物車裡的課程
import type { Status } from "@/components/ui";

export type CartItem = {
    id: string;
    title: string;
    meta: string;
    price: number;
    quantity: number;
    seatsLeft: number;
    status: { label: string; badge: Status | "neutral" };
    tone: "dark" | "blue" | "pink";
};

export const initialCart: CartItem[] = [
    {
        id: "react",
        title: "React 基礎",
        meta: "線上直播・12 堂・每週二 19:00",
        price: 3200,
        quantity: 1,
        seatsLeft: 8,
        status: { label: "進行中", badge: "info" },
        tone: "blue",
    },
    {
        id: "nextjs",
        title: "Next.js 全端",
        meta: "實體＋線上・16 堂・每週六 13:00",
        price: 4800,
        quantity: 2,
        seatsLeft: 6,
        status: { label: "即將開課", badge: "pending" },
        tone: "dark",
    },
    {
        id: "sass",
        title: "Sass 與 Design Token",
        meta: "線上直播・8 堂・每週四 19:00",
        price: 2400,
        quantity: 1,
        seatsLeft: 1,
        status: { label: "線上直播", badge: "info" },
        tone: "pink",
    },
];

// 優惠碼：每一人次折抵的金額
export const coupons: Record<string, { label: string; perSeat: number }> = {
    EARLY2026: { label: "早鳥優惠", perSeat: 300 },
};
