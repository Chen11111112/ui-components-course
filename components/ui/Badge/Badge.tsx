// components/ui/Badge/Badge.tsx
import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./Badge.module.scss";

export type Status = "success" | "warning" | "danger" | "info" | "pending";

export type BadgeProps = ComponentProps<"span"> & {
    status?: Status | "neutral";
    dot?: boolean;
};

export function Badge({ status = "neutral", dot = false, className, ...rest }: BadgeProps) {
    return <span className={cx(styles.badge, styles[status], dot && styles.dot, className)} {...rest} />;
}