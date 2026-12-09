// app/order/Order.tsx
"use client"
import { Alert, Badge, Button } from "@/components/ui";
import styles from "@/styles/Order.module.scss";

export function OrdersPage() {
    return (
        <div className={styles.list}>
            <Alert status="success" title="訂單已送出" dismissible autoCloseMs={4000}>
                我們已寄確認信到你的信箱。
            </Alert>

            <Alert status="warning" title="部分商品未成功加入" dismissible>
                10 件商品中有 2 件已售完，其餘 8 件已加入訂單。
            </Alert>

            <Alert status="danger" title={<strong>付款沒有成功</strong>} action={<Button variant="secondary" size="sm">重新付款</Button>}>
                信用卡被銀行拒絕，請確認卡號或改用其他付款方式。你的訂單內容已保留。
            </Alert>

            <p>
                訂單 #1024 <Badge status="success" dot>已付款</Badge>{" "}
                訂單 #1025 <Badge status="warning" dot>待出貨</Badge>{" "}
                訂單 #1026 <Badge>已取消</Badge>
            </p>
        </div>
    );
}