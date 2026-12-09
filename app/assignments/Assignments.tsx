"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    Alert,
    Badge,
    Button,
    ButtonGroup,
    Card,
    CardBody,
    CardDescription,
    CardTitle,
    Container,
    Stack,
    TextField,
} from "@/components/ui";
import styles from "@/styles/Assignments.module.scss";

type AssignmentStatus = "pending" | "submitted" | "overdue";
type Filter = "all" | AssignmentStatus;

type Assignment = {
    id: string;
    title: string;
    status: AssignmentStatus;
    note: string;
    dueTomorrow?: boolean;
};

// 假資料
const initialAssignments: Assignment[] = [
    { id: "w6", title: "第 6 週：TextField 元件", status: "pending", note: "11/18（三）23:59 截止", dueTomorrow: true },
    { id: "w5", title: "第 5 週：Card 元件", status: "pending", note: "11/18（三）23:59 截止", dueTomorrow: true },
    { id: "w4", title: "第 4 週：Button 元件", status: "submitted", note: "11/10 繳交・已批改 92 分" },
    { id: "w3", title: "第 3 週：Sass 變數與 mixin", status: "overdue", note: "11/04 截止・尚未繳交" },
    { id: "w2", title: "第 2 週：TypeScript 型別", status: "submitted", note: "10/27 繳交・已批改 88 分" },
    { id: "w1", title: "第 1 週：環境建置", status: "submitted", note: "10/20 繳交・已批改 100 分" },
];

const statusBadge = {
    pending: { label: "未繳", status: "warning" },
    submitted: { label: "已繳", status: "success" },
    overdue: { label: "逾期", status: "neutral" },
} as const;

const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "全部" },
    { key: "pending", label: "未繳" },
    { key: "submitted", label: "已繳" },
    { key: "overdue", label: "逾期" },
];

export default function Assignments() {
    const [assignments, setAssignments] = useState(initialAssignments);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("all");
    const [loadingIds, setLoadingIds] = useState<ReadonlySet<string>>(() => new Set());
    const timers = useRef<number[]>([]);

    useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

    // 加分：為什麼用 useMemo？
    // 每打一個字搜尋，query 改變就會整頁重新 render。
    // - counts 只依賴 assignments：打字時不用重算，依賴陣列也清楚寫出「數量只跟資料有關」。
    // - filtered 依賴 assignments、filter、query：三個都沒變時（例如只有某一列在 loading）就直接沿用上次結果。
    // 老實說，只有 6 筆資料時重算的成本幾乎是 0，不用 useMemo 也完全不會卡；
    // 這裡用它主要是把「誰依賴誰」寫清楚，資料量變大（例如幾百筆）時才真的有效能差異。
    const counts = useMemo(() => {
        const result: Record<Filter, number> = { all: assignments.length, pending: 0, submitted: 0, overdue: 0 };
        for (const item of assignments) result[item.status] += 1;
        return result;
    }, [assignments]);

    const filtered = useMemo(() => {
        const keyword = query.trim().toLowerCase();
        return assignments.filter(
            (item) =>
                (filter === "all" || item.status === filter) &&
                (keyword === "" || item.title.toLowerCase().includes(keyword)),
        );
    }, [assignments, filter, query]);

    const dueTomorrow = assignments.filter((item) => item.status === "pending" && item.dueTomorrow).length;

    // useCallback + memo(AssignmentRow)：按某一列的「繳交」時，其他列的 props 都沒變，不會重新 render
    const handleSubmit = useCallback((id: string) => {
        setLoadingIds((prev) => new Set(prev).add(id));
        const timer = window.setTimeout(() => {
            // 只換掉被操作的那一筆，其他筆維持同一個物件
            setAssignments((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, status: "submitted", note: "11/17 繳交・等待批改" } : item,
                ),
            );
            setLoadingIds((prev) => {
                const next = new Set(prev);
                next.delete(id);
                return next;
            });
        }, 1000);
        timers.current.push(timer);
    }, []);

    return (
        <Container size="md">
            <main className={styles.main}>
                <Stack gap={6} align="stretch">
                    <Stack gap={1}>
                        <h1 className={styles.heading}>作業繳交</h1>
                        <p className={styles.lead}>React 基礎・第 1–6 週</p>
                    </Stack>

                    {dueTomorrow > 0 ? (
                        <Alert key="warning" status="warning" title={`有 ${dueTomorrow} 份作業明天到期`}>
                            11/18（三）23:59 前要繳交，逾期只能補交，成績打 8 折。
                        </Alert>
                    ) : (
                        <Alert key="success" status="success" title="明天到期的作業都繳完了">
                            做得好！下一份作業 11/25 截止。
                        </Alert>
                    )}

                    <Stack direction="horizontal" gap={4} align="end">
                        <TextField
                            label="搜尋作業"
                            type="search"
                            placeholder="輸入作業名稱"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            className={styles.search}
                        />
                        <ButtonGroup label="依狀態篩選">
                            {filters.map(({ key, label }) => (
                                <Button
                                    key={key}
                                    variant="secondary"
                                    size="sm"
                                    pressed={filter === key}
                                    onClick={() => setFilter(key)}
                                >
                                    {label} {counts[key]}
                                </Button>
                            ))}
                        </ButtonGroup>
                    </Stack>

                    {filtered.length === 0 ? (
                        <Alert status="info" title="找不到符合的作業">
                            換個關鍵字，或切回「全部」。
                        </Alert>
                    ) : (
                        <Stack gap={3} align="stretch">
                            {filtered.map((item) => (
                                <AssignmentRow
                                    key={item.id}
                                    assignment={item}
                                    loading={loadingIds.has(item.id)}
                                    onSubmit={handleSubmit}
                                />
                            ))}
                        </Stack>
                    )}
                </Stack>
            </main>
        </Container>
    );
}

type AssignmentRowProps = {
    assignment: Assignment;
    loading: boolean;
    onSubmit: (id: string) => void;
};

const AssignmentRow = memo(function AssignmentRow({ assignment, loading, onSubmit }: AssignmentRowProps) {
    const badge = statusBadge[assignment.status];

    return (
        <Card>
            <CardBody>
                <Stack direction="horizontal" justify="between" align="center" gap={4}>
                    <Stack gap={1}>
                        <Stack direction="horizontal" gap={2} align="center">
                            <CardTitle as="h2">{assignment.title}</CardTitle>
                            <Badge status={badge.status} dot>
                                {badge.label}
                            </Badge>
                        </Stack>
                        <CardDescription>{assignment.note}</CardDescription>
                    </Stack>

                    {assignment.status === "submitted" ? (
                        <Button variant="secondary" size="sm">
                            查看
                        </Button>
                    ) : (
                        <Button
                            variant={assignment.status === "pending" ? "primary" : "secondary"}
                            size="sm"
                            loading={loading}
                            onClick={() => onSubmit(assignment.id)}
                        >
                            {assignment.status === "pending" ? "繳交" : "補交"}
                        </Button>
                    )}
                </Stack>
            </CardBody>
        </Card>
    );
});
