// components/ui/Alert/Alert.tsx
"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { cx } from "../cx";
import type { Status } from "../Badge/Badge";
import styles from "./Alert.module.scss";

const icons: Record<Status, string> = {
    success: "✓",
    warning: "!",
    danger: "×",
    info: "i",
    pending: "…",
};

export type AlertProps = Omit<ComponentProps<"div">,"title"> & {
    status?: Status;
    action?: ReactNode;
    dismissible?: boolean;
    autoCloseMs?: number;
    title:ReactNode;
    onDismiss?: () => void;
};

export function Alert({
    status = "info",
    title,
    action,
    dismissible = false,
    autoCloseMs,
    onDismiss,
    className,
    children,
    ...rest
}: AlertProps) {
    const [open, setOpen] = useState(true);
    const urgent = status === "danger" || status === "warning";

    useEffect(() => {
        if (!autoCloseMs || !open) return;
        const id = window.setTimeout(() => {
            setOpen(false);
            onDismiss?.();
        }, autoCloseMs);
        return () => window.clearTimeout(id);
    }, [autoCloseMs, open, onDismiss]);

    if (!open) return null;

    const dismiss = () => {
        setOpen(false);
        onDismiss?.();
    };

    return (
        <div
            role={urgent ? "alert" : "status"}
            className={cx(styles.alert, styles[status], className)}
            {...rest}
        >
            <span className={styles.icon} aria-hidden="true">{icons[status]}</span>
            <div className={styles.content}>
                <p className={styles.title}>{title}</p>
                {children && <div className={styles.description}>{children}</div>}
                {action && <div className={styles.action}>{action}</div>}
            </div>
            {dismissible && (
                <button type="button" className={styles.close} aria-label="關閉提示" onClick={dismiss}>
                    ×
                </button>
            )}
        </div>
    );
}