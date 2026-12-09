import { cx } from '../cx';
import styles from './Container.module.scss'
import type { ComponentProps } from "react"

export type ContainerProps = ComponentProps<"div"> & {
    size?: "sm" | "md" | "lg";
}
export function Container({size = "lg",className, ...rest}: ContainerProps){
    return <div className={cx( styles.container, styles[size], className)} {...rest}/>
}