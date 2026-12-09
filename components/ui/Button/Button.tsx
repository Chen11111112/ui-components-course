import styles from './Button.module.scss'
import type { ComponentProps } from 'react';
import { cx } from '../cx'

// 與衆不同的 最容易被記得
export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "sm" | "md" | "lg"; // 目標越大 越友善

export type ButtonProps = ComponentProps<"button"> & {
    variant?: ButtonVariant,
    size?: ButtonSize,
    fullWidth?: boolean,
    loading?: boolean,
    pressed?: boolean; // 文字樣式按鈕判斷：現在點擊的B U I是哪一個
}

export function Button({
    children,
    variant = "primary",
    size =  "md",
    className,
    fullWidth = false,
    loading = false,
    disabled,
    type = "button",
    pressed,
    ...rest
  }:ButtonProps){
    return (
        <button
            type = {type}
            disabled = {disabled || loading} // loading 時一定不能再按（防重複提交）
            aria-busy = {loading || undefined}
            aria-pressed={pressed}
            className={
                cx(
                    styles.button,
                    styles[variant],
                    styles[size],
                    fullWidth && styles.fullWidth,
                    pressed && styles.pressed,
                    className
                )
            }
            {...rest}
        > 
            {loading && <span className={styles.spinner} aria-hidden="true"/>}
            {children}
        </button>
    )
}
