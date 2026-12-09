import type { ComponentProps } from "react";
import { cx } from "../cx";
import styles from "./Stack.module.scss";

type Gap = 1 | 2 | 3 | 4 | 6 | 8;
type Align = "start" | "center" | "end" | "stretch";
type Justify = "start" | "center" | "between" | "end";

type StackProps = ComponentProps<"div"> & {
    direction?: "vertical" | "horizontal";
    gap?: Gap;
    align?: Align;
    justify?: Justify;
};

const alignClass: Record<Align, string> = {
    start: styles.alignStart,
    center: styles.alignCenter,
    end: styles.alignEnd,
    stretch: styles.alignStretch,
};

const justifyClass: Record<Justify, string> = {
    start: styles.justifyStart,
    center: styles.justifyCenter,
    between: styles.justifyBetween,
    end: styles.justifyEnd,
};

export function Stack({
    direction="vertical",
    align="start",
    justify="start",
    gap=4,
    className,...rest}: StackProps){
    return (
        <div className={cx(
            styles.stack,
            styles[direction],
            styles[`gap${gap}`],
            alignClass[align],
            justifyClass[justify],
            className
         )} {...rest}/>
    )
}