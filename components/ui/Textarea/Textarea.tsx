// components/ui/Textarea/Textarea.tsx
import { useId, type ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./Textarea.module.scss";

export type TextareaProps = ComponentProps<"textarea"> & {
    label: string;
    hint?: string;
    error?: string;
    /** 最少字數；有填但不足時 hint 會自動變成「還差 N 個字」 */
    minLength?: number;
};

export function Textarea({
    label,
    hint,
    error,
    id,
    required,
    maxLength,
    minLength,
    value,
    rows = 4,
    className,
    ...rest
}: TextareaProps) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const countId = `${inputId}-count`;

    const length = typeof value === "string" ? value.length : 0;
    // 有填但還沒到 minLength：hint 改成「還差 N 個字」並標成紅色（空白時維持原本的 hint，不要一開始就罵人）
    const tooShort = minLength !== undefined && length > 0 && length < minLength && !error;
    const hintText = tooShort ? `還差 ${minLength - length} 個字` : hint;
    // 有錯誤時不顯示 hint，aria-describedby 也就不會指向不存在的元素
    const showHint = Boolean(hintText) && !error;

    const describedBy =
        [error ? errorId : null, showHint ? hintId : null, maxLength ? countId : null].filter(Boolean).join(" ") ||
        undefined;

    return (
        <div className={cx(styles.field, error && styles.hasError, tooShort && styles.tooShort, className)}>
            <label htmlFor={inputId} className={styles.label}>
                {label}
                {required && <span className={styles.required} aria-hidden="true">*</span>}
            </label>

            <textarea
                id={inputId}
                required={required}
                maxLength={maxLength}
                minLength={minLength}
                value={value}
                rows={rows}
                aria-invalid={error || tooShort ? true : undefined}
                aria-describedby={describedBy}
                className={styles.textarea}
                {...rest}
            />

            <div className={styles.meta}>
                {error && (
                    <p id={errorId} className={styles.error}>
                        <span className={styles.errorIcon} aria-hidden="true">!</span>
                        {error}
                    </p>
                )}
                {showHint && <p id={hintId} className={styles.hint}>{hintText}</p>}
                {maxLength !== undefined && (
                    <span id={countId} className={styles.count}>
                        {length} / {maxLength}
                    </span>
                )}
            </div>
        </div>
    );
}
