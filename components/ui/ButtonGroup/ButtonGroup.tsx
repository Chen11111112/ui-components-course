// label, role, aria-label 是爲了無障礙所寫，畫面上不會有任何變化
// 無障礙不寫不影響評分（畢竟沒有寫過的人不可能知道）
import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./ButtonGroup.module.scss";

type ButtonGroupProps = ComponentProps<"div"> & {
    label: string;
};

export function ButtonGroup({ label, className, ...rest }: ButtonGroupProps) {
    return <div role="group" aria-label={label} className={cx(styles.group, className)} {...rest} />;
}

// 放在 ButtonGroup 中間、只顯示數值的格子（例如 − 2 +）：外框跟 secondary sm 按鈕一樣，但不能按
// aria-live 讓螢幕閱讀器在數字改變時唸出來
export function ButtonGroupValue({ className, ...rest }: ComponentProps<"span">) {
    return <span aria-live="polite" className={cx(styles.value, className)} {...rest} />;
}
