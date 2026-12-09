import { cx } from '../cx';
import styles from './Card.module.scss'
import type { ComponentProps } from "react"

export type CardProps = ComponentProps<"div"> & {
    highlighted ?: boolean;
    orientation?: "vertical" | "horizontal";
}
export function Card({highlighted=false, orientation="vertical",className, ...rest}: CardProps){
    return <div 
    className={cx( styles.card, 
        highlighted && styles.highlighted,
        orientation === "horizontal" && styles.horizontal,
         className)}
    {...rest}
    />
}
// 排版
export function CardHeader({className, ...rest}: ComponentProps<"div">){
    return <div 
    className={cx( styles.header, className)}
    {...rest}
    />
}
export function CardBody({className, ...rest}: ComponentProps<"div">){
    return <div 
    className={cx( styles.body, className)}
    {...rest}
    />
}
export type CardFooterProps = ComponentProps<"div"> & {
    align?: "start" | "end" | "stretch"
}
export function CardFooter({align = "start", className, ...rest}: CardFooterProps){
    return <div 
    className={cx( styles.footer, styles[align], className)}
    {...rest}
    />
}
// 文字
export type CardTitleProps = ComponentProps<"h3"> & {
    as?: "h1" | "h2" | "h3" | "h4"
}
export function CardTitle({as: Tag = "h3", className, ...rest}: CardTitleProps){
    return <Tag
    className={cx( styles.title, className)}
    {...rest}
    />
}
export function CardDescription({className, ...rest}: ComponentProps<"p">){
    return <div 
    className={cx( styles.description, className)}
    {...rest}
    />
}
export function CardImage({ className, alt, ...rest }: ComponentProps<"img">) {
    return <img className={cx(styles.image, className)} alt={alt} {...rest} />;
}

// 還沒有圖片時的封面佔位：漸層底＋置中文字，排版和 CardImage 一樣
export function CardImagePlaceholder({ className, ...rest }: ComponentProps<"div">) {
    return <div className={cx(styles.image, styles.placeholder, className)} {...rest} />;
}

// 清單列左側的小封面（160×100），tone 換漸層顏色
export type CardThumbnailProps = ComponentProps<"div"> & {
    tone?: "dark" | "blue" | "pink";
};
export function CardThumbnail({ tone = "dark", className, ...rest }: CardThumbnailProps) {
    return <div className={cx(styles.thumbnail, styles[`tone-${tone}`], className)} {...rest} />;
}

export function CardContent({ className, ...rest }: ComponentProps<"div">) {
    return <div className={cx(styles.content, className)} {...rest} />;
}