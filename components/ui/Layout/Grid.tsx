// components/ui/Layout/Grid.tsx
// 等寬欄位排版；手機寬度（≤ 640px）一律變成一欄
// aside：左欄自動填滿、右欄固定 360px（例如清單＋摘要），≤ 900px 變成上下排
import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./Grid.module.scss";

type Cols = 1 | 2 | 3 | 4;
type Gap = 2 | 4 | 6 | 8;

export type GridProps = ComponentProps<"div"> & {
    cols?: Cols;
    gap?: Gap;
    aside?: boolean;
};

export function Grid({ cols = 2, gap = 6, aside = false, className, ...rest }: GridProps) {
    return (
        <div
            className={cx(styles.grid, aside ? styles.aside : styles[`cols${cols}`], styles[`gap${gap}`], className)}
            {...rest}
        />
    );
}
