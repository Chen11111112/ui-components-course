// app/editor/Editor.tsx
"use client";

import { useState } from "react";
import { Button, ButtonGroup, LinkButton } from "@/components/ui";
import styles from "@/styles/Editor.module.scss";

type Format = "bold" | "italic" | "underline";

const formatButtons: { format: Format; text: string; label: string }[] = [
    { format: "bold", text: "B", label: "粗體" },
    { format: "italic", text: "I", label: "斜體" },
    { format: "underline", text: "U", label: "底線" },
];

export function Editor() {
    const [formats, setFormats] = useState<Format[]>(["bold"]);
    const [status, setStatus] = useState<"draft" | "publishing" | "published">("draft");

    const toggle = (format: Format) => {
        setFormats((prev) => (prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format]));
    };

    const publish = () => {
        setStatus("publishing");
        window.setTimeout(() => setStatus("published"), 1500);
    };

    return (
        <main className={styles.page}>
            <header className={styles.topbar}>
                <LinkButton href="/" variant="ghost">← 返回</LinkButton>
                <div className={styles.actions}>
                    <Button variant="secondary" disabled={status !== "draft"}>儲存草稿</Button>
                    <Button loading={status === "publishing"} disabled={status === "published"} onClick={publish}>
                        {status === "published" ? "已發布" : "發布"}
                    </Button>
                </div>
            </header>

            <ButtonGroup label="文字格式">
                {formatButtons.map((item) => (
                    <Button
                        key={item.format}
                        variant="secondary"
                        size="sm"
                        aria-label={item.label}
                        pressed={formats.includes(item.format)}
                        onClick={() => toggle(item.format)}
                    >
                        {item.text}
                    </Button>
                ))}
            </ButtonGroup>

            <article className={styles.article}>
                <h1>為什麼按鈕要有 focus 外框？</h1>
                <p>用鍵盤操作網頁的人，靠外框知道自己現在在哪裡。拿掉外框卻沒有補上替代樣式，等於把他們的眼睛矇住。</p>
            </article>

            <section className={styles.danger}>
                <div>
                    <h2>刪除這篇文章</h2>
                    <p>刪除後無法復原。</p>
                </div>
                <Button variant="danger">刪除文章</Button>
            </section>
        </main>
    );
}