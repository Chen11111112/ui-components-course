// app/cart/useCart.ts
// 購物車的狀態和計算都在這裡，畫面只負責顯示（加分：抽成 useCart hook）
import { useCallback, useMemo, useState } from "react";
import { coupons, type CartItem } from "./data";

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 5;

// 加分：Intl.NumberFormat → 「NT$ 14,000」
const numberFormat = new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 0 });
export const formatPrice = (amount: number) => `NT$ ${numberFormat.format(amount)}`;

type Removed = { item: CartItem; index: number; key: number };

export function useCart(initialItems: CartItem[], initialCoupon: string | null = null) {
    const [items, setItems] = useState(initialItems);
    const [couponCode, setCouponCode] = useState<string | null>(initialCoupon);
    const [removed, setRemoved] = useState<Removed | null>(null);

    // 小計、人次、折扣、合計全部由 items 算出來，不另外存
    const summary = useMemo(() => {
        const seats = items.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const coupon = couponCode ? coupons[couponCode] : undefined;
        const discount = coupon ? Math.min(coupon.perSeat * seats, subtotal) : 0;
        return {
            seats,
            subtotal,
            discount,
            discountLabel: coupon ? `${coupon.label} ${couponCode}` : null,
            total: subtotal - discount,
        };
    }, [items, couponCode]);

    const lowSeatItems = useMemo(() => items.filter((item) => item.seatsLeft <= 1), [items]);

    const setQuantity = useCallback((id: string, quantity: number) => {
        const next = Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, quantity));
        setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: next } : item)));
    }, []);

    // 移除時記住原本的位置，復原時放回去
    const remove = useCallback(
        (id: string) => {
            const index = items.findIndex((item) => item.id === id);
            if (index === -1) return;
            setRemoved({ item: items[index], index, key: Date.now() });
            setItems((prev) => prev.filter((item) => item.id !== id));
        },
        [items],
    );

    const undoRemove = useCallback(() => {
        if (!removed) return;
        setItems((prev) => {
            const next = [...prev];
            next.splice(Math.min(removed.index, next.length), 0, removed.item);
            return next;
        });
        setRemoved(null);
    }, [removed]);

    // 給 Alert 的 onDismiss：要固定住，Alert 的 5 秒倒數才不會每次 render 都重來
    const dismissRemoved = useCallback(() => setRemoved(null), []);

    // 回傳錯誤訊息；成功回傳 null
    const applyCoupon = useCallback((input: string) => {
        const code = input.trim().toUpperCase();
        if (code === "") return "請先輸入優惠碼";
        if (!coupons[code]) {
            setCouponCode(null);
            return "優惠碼不存在或已過期";
        }
        setCouponCode(code);
        return null;
    }, []);

    const clear = useCallback(() => {
        setItems([]);
        setRemoved(null);
    }, []);

    return {
        items,
        summary,
        lowSeatItems,
        removed,
        setQuantity,
        remove,
        undoRemove,
        dismissRemoved,
        applyCoupon,
        clear,
    };
}
