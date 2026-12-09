import { ComponentProps, useId } from "react"
import {cx} from "../cx"
import styles from "./TextField.module.scss"

export type TextFieldProps = ComponentProps<"input"> & {
    label :string;
    hint ?: string;
    error ?: string;
    required ?:boolean;
}
export function TextField({
    id, 
    label,
    hint,
    error,
    required,
    className, 
    ...rest}:TextFieldProps){
        const autoId = useId();
        const inputId = id ?? autoId
        const hintId = `${inputId}-hint`
        const errorId = `${inputId}-error`
        // 第四章練習：有錯誤時不顯示 hint，aria-describedby 也不指向不存在的 hint
        const showHint = Boolean(hint) && !error
        // .filter(Boolean) 過濾 false undefined null
        const describedBy = [error ? errorId : null, showHint ? hintId : null].filter(Boolean).join(" ") || undefined
    return (
        <div className={cx(
            styles.field,
            error && styles.hasError,
            className
        )}>
            <label htmlFor={inputId} className = {styles.label}>
                {label}
                {required && <span className={styles.required} aria-hidden="true">*</span>}
            </label>
            <input
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className = {styles.input}
            required = {required}
            {...rest}
            />
            {showHint && (
                <p id={hintId} className = {styles.hint}>{hint}</p>
            )}
            {error && (
                <p id={errorId} className = {styles.error}>
                    <span className={styles.errorIcon} aria-hidden="true">!</span>
                    {error}
                </p>
            )}
        </div>
        
    )
}