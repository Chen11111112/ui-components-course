// components/ui/Button/LinkButton.tsx
// 長得像 Button、行為是連結：要「換頁」就用它，不要用 <Button onClick={router.push}>
// 這樣使用者可以按右鍵開新分頁、螢幕閱讀器也會唸成「連結」
import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "../cx";
import type { ButtonSize, ButtonVariant } from "./Button";
import styles from "./Button.module.scss";

export type LinkButtonProps = ComponentProps<typeof Link> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
};

export function LinkButton({ variant = "primary", size = "md", fullWidth = false, className, ...rest }: LinkButtonProps) {
    return (
        <Link
            className={cx(styles.button, styles[variant], styles[size], fullWidth && styles.fullWidth, className)}
            {...rest}
        />
    );
}
