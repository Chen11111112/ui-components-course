// components/ui/Icon/Icon.tsx
// 線條圖示一律用 currentColor，放進 Button 時會自動跟著按鈕文字變色
import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./Icon.module.scss";

export type IconName = "arrowLeft" | "heart" | "heartFill";

const paths: Record<IconName, { d: string; filled?: boolean }> = {
    arrowLeft: { d: "M19 12H5m0 0 6-6m-6 6 6 6" },
    heart: {
        d: "M12 20.5s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z",
    },
    heartFill: {
        d: "M12 20.5s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z",
        filled: true,
    },
};

export type IconProps = Omit<ComponentProps<"svg">, "children"> & {
    name: IconName;
    size?: 16 | 18 | 20;
};

export function Icon({ name, size = 16, className, ...rest }: IconProps) {
    const { d, filled } = paths[name];
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className={cx(styles.icon, className)}
            {...rest}
        >
            <path d={d} />
        </svg>
    );
}
