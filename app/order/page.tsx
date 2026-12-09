// app/order/page.tsx
import { OrdersPage }  from "./Order";
import styles from "@/styles/Order.module.scss";

export const metadata = { title: "訂單狀態" };

export default function OrderPage() {
    return (
        <main className={styles.page}>
            <OrdersPage />
        </main>
    );
}