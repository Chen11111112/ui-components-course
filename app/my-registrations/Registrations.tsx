// app/my-registrations/Registrations.tsx
"use client";

import { useCallback, useMemo, useState } from "react";
import {
    Alert,
    Badge,
    Button,
    Card,
    CardBody,
    CardDescription,
    CardTitle,
    TextField,
    type Status,
} from "@/components/ui";
import styles from "@/styles/Registrations.module.scss";

type RecordStatus = "paid" | "unpaid" | "waitlist" | "cancelled";

type Registration = {
    id: number;
    title: string;
    date: string;
    status: RecordStatus;
};

const badgeOf: Record<RecordStatus, { status: Status | "neutral"; label: string }> = {
    paid: { status: "success", label: "已付款" },
    unpaid: { status: "warning", label: "待付款" },
    waitlist: { status: "pending", label: "候補中" },
    cancelled: { status: "neutral", label: "已取消" },
};

const initialRecords: Registration[] = [
    { id: 1, title: "React 工作坊", date: "11/23（六）13:00", status: "paid" },
    { id: 2, title: "UIUX 講座", date: "11/27（三）19:00", status: "unpaid" },
    { id: 3, title: "Figma 實作", date: "11/30（六）10:00", status: "waitlist" },
    { id: 4, title: "Next.js 讀書會", date: "11/16（六）14:00", status: "cancelled" },
];

export function Registrations() {
    const [records, setRecords] = useState(initialRecords);
    const [keyword, setKeyword] = useState("");
    const [payingId, setPayingId] = useState<number | null>(null);
    const [justPaid, setJustPaid] = useState<Registration | null>(null);

    const unpaidCount = records.filter((r) => r.status === "unpaid").length;

    const filtered = useMemo(() => {
        const q = keyword.trim().toLowerCase();
        if (!q) return records;
        return records.filter((r) => r.title.toLowerCase().includes(q));
    }, [records, keyword]);

    // 用 useCallback 固定住函式，Alert 的 useEffect 才不會每打一個字就重新倒數
    const clearJustPaid = useCallback(() => setJustPaid(null), []);

    const pay = (record: Registration) => {
        setPayingId(record.id);
        window.setTimeout(() => {
            setRecords((prev) => prev.map((r): Registration => (r.id === record.id ? { ...r, status: "paid" } : r)));
            setPayingId(null);
            setJustPaid(record);
        }, 1500);
    };

    return (
        <main className={styles.page}>
            <h1 className={styles.heading}>我的報名紀錄</h1>

            {justPaid && (
                <Alert
                    key={justPaid.id}
                    status="success"
                    title="付款完成"
                    dismissible
                    autoCloseMs={4000}
                    onDismiss={clearJustPaid}
                >
                    「{justPaid.title}」已完成付款，確認信已寄到你的信箱。
                </Alert>
            )}

            {unpaidCount > 0 && (
                <Alert status="warning" title={`你有 ${unpaidCount} 筆報名尚未付款`}>
                    活動前 3 天還沒付款，名額會釋出給候補的人。
                </Alert>
            )}

            <TextField label="搜尋活動" value={keyword} onChange={(e) => setKeyword(e.target.value)} />

            {filtered.length === 0 ? (
                <Alert status="info" title="找不到符合的報名紀錄">
                    換個關鍵字，或清空搜尋看全部紀錄。
                </Alert>
            ) : (
                <ul className={styles.list}>
                    {filtered.map((record) => {
                        const badge = badgeOf[record.status];
                        return (
                            <li key={record.id}>
                                <Card>
                                    <CardBody className={styles.row}>
                                        <div className={styles.info}>
                                            <div className={styles.titleRow}>
                                                <CardTitle as="h2">{record.title}</CardTitle>
                                                <Badge status={badge.status} dot>
                                                    {badge.label}
                                                </Badge>
                                            </div>
                                            <CardDescription>{record.date}</CardDescription>
                                        </div>
                                        {record.status === "unpaid" ? (
                                            <Button size="sm" loading={payingId === record.id} onClick={() => pay(record)}>
                                                付款
                                            </Button>
                                        ) : (
                                            <Button size="sm" variant="secondary">
                                                查看
                                            </Button>
                                        )}
                                    </CardBody>
                                </Card>
                            </li>
                        );
                    })}
                </ul>
            )}
        </main>
    );
}
