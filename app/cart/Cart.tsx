"use client";

import { useEffect, useRef, useState } from "react";
import {
    Alert,
    Badge,
    Button,
    ButtonGroup,
    ButtonGroupValue,
    Card,
    CardBody,
    CardThumbnail,
    CardTitle,
    Container,
    Grid,
    LinkButton,
    Stack,
    TextField,
} from "@/components/ui";
import styles from "@/styles/Cart.module.scss";
import { initialCart } from "./data";
import { formatPrice, MAX_QUANTITY, MIN_QUANTITY, useCart } from "./useCart";

const INITIAL_COUPON = "EARLY2026";

export default function Cart() {
    const { items, summary, lowSeatItems, removed, setQuantity, remove, undoRemove, dismissRemoved, applyCoupon, clear } =
        useCart(initialCart, INITIAL_COUPON);

    const [couponInput, setCouponInput] = useState(INITIAL_COUPON);
    const [couponError, setCouponError] = useState<string | undefined>();
    const [checkingOut, setCheckingOut] = useState(false);
    const [checkedOut, setCheckedOut] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const isEmpty = items.length === 0;

    const handleApply = () => setCouponError(applyCoupon(couponInput) ?? undefined);

    const handleCheckout = () => {
        setCheckingOut(true);
        timer.current = window.setTimeout(() => {
            setCheckingOut(false);
            setCheckedOut(true);
            clear();
        }, 1500);
    };

    return (
        <Container size="lg">
            <main className={styles.main}>
                <Stack gap={6} align="stretch">
                    <Stack gap={1}>
                        <h1 className={styles.heading}>購物車</h1>
                        <p className={styles.lead}>{items.length} 堂課</p>
                    </Stack>

                    {checkedOut && (
                        <Alert status="success" title="報名已送出" dismissible onDismiss={() => setCheckedOut(false)}>
                            確認信已寄到你的信箱，請在 30 分鐘內完成付款。
                        </Alert>
                    )}

                    {removed && (
                        <Alert
                            key={removed.key}
                            status="info"
                            title={`已移除「${removed.item.title}」`}
                            dismissible
                            autoCloseMs={5000}
                            onDismiss={dismissRemoved}
                            action={
                                <Button variant="secondary" size="sm" onClick={undoRemove} disabled={checkingOut}>
                                    復原
                                </Button>
                            }
                        >
                            5 秒內可以復原。
                        </Alert>
                    )}

                    {lowSeatItems.length > 0 && (
                        <Alert
                            status="warning"
                            title={
                                lowSeatItems.length === 1
                                    ? `「${lowSeatItems[0].title}」只剩 ${lowSeatItems[0].seatsLeft} 個名額`
                                    : `${lowSeatItems.map((item) => `「${item.title}」`).join("")}名額快滿了`
                            }
                        >
                            結帳前名額可能會被別人搶走。
                        </Alert>
                    )}

                    {isEmpty ? (
                        <Card>
                            <CardBody>
                                <Stack gap={3} align="center" className={styles.empty}>
                                    <CardTitle as="h2">購物車是空的</CardTitle>
                                    <p className={styles.muted}>去看看有哪些課程適合你。</p>
                                    <LinkButton href="/">去逛課程</LinkButton>
                                </Stack>
                            </CardBody>
                        </Card>
                    ) : (
                        <Grid aside gap={6}>
                            <Stack gap={3} align="stretch">
                                {items.map((item) => (
                                    <Card key={item.id}>
                                        <CardBody className={styles.itemBody}>
                                            <Stack direction="horizontal" gap={4} align="center" className={styles.item}>
                                                <CardThumbnail tone={item.tone} role="img" aria-label={`${item.title}課程封面`} />

                                                <Stack gap={1} className={styles.info}>
                                                    <Stack direction="horizontal" gap={2} align="center">
                                                        <CardTitle as="h2">{item.title}</CardTitle>
                                                        {item.seatsLeft <= 1 ? (
                                                            <Badge status="warning" dot>
                                                                剩 {item.seatsLeft} 個名額
                                                            </Badge>
                                                        ) : (
                                                            <Badge status={item.status.badge} dot>
                                                                {item.status.label}
                                                            </Badge>
                                                        )}
                                                    </Stack>
                                                    <p className={styles.muted}>{item.meta}</p>
                                                    <p className={styles.price}>
                                                        {formatPrice(item.price)}
                                                        {item.quantity > 1 && ` × ${item.quantity}`}
                                                    </p>
                                                </Stack>

                                                <Stack gap={2} align="end" className={styles.actions}>
                                                    <ButtonGroup label={`${item.title}報名人數`}>
                                                        <Button
                                                            variant="secondary"
                                                            size="sm"
                                                            aria-label="減少一人"
                                                            disabled={checkingOut || item.quantity <= MIN_QUANTITY}
                                                            onClick={() => setQuantity(item.id, item.quantity - 1)}
                                                        >
                                                            −
                                                        </Button>
                                                        <ButtonGroupValue>{item.quantity}</ButtonGroupValue>
                                                        <Button
                                                            variant="secondary"
                                                            size="sm"
                                                            aria-label="增加一人"
                                                            disabled={checkingOut || item.quantity >= MAX_QUANTITY}
                                                            onClick={() => setQuantity(item.id, item.quantity + 1)}
                                                        >
                                                            +
                                                        </Button>
                                                    </ButtonGroup>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        disabled={checkingOut}
                                                        onClick={() => remove(item.id)}
                                                    >
                                                        移除
                                                    </Button>
                                                </Stack>
                                            </Stack>
                                        </CardBody>
                                    </Card>
                                ))}
                            </Stack>

                            <Card>
                                <CardBody className={styles.summary}>
                                    <Stack gap={4} align="stretch">
                                        <CardTitle as="h2">訂單摘要</CardTitle>

                                        <dl className={styles.rows}>
                                            <div className={styles.row}>
                                                <dt>小計（{summary.seats} 人次）</dt>
                                                <dd>{formatPrice(summary.subtotal)}</dd>
                                            </div>
                                            {summary.discountLabel && (
                                                <div className={styles.row}>
                                                    <dt>{summary.discountLabel}</dt>
                                                    <dd className={styles.discount}>− {formatPrice(summary.discount)}</dd>
                                                </div>
                                            )}
                                            <div className={`${styles.row} ${styles.total}`}>
                                                <dt>合計</dt>
                                                <dd>{formatPrice(summary.total)}</dd>
                                            </div>
                                        </dl>

                                        <Stack direction="horizontal" gap={2} align="start" className={styles.coupon}>
                                            <TextField
                                                label="優惠碼"
                                                value={couponInput}
                                                error={couponError}
                                                disabled={checkingOut}
                                                onChange={(event) => {
                                                    setCouponInput(event.target.value);
                                                    setCouponError(undefined);
                                                }}
                                                onKeyDown={(event) => {
                                                    if (event.key === "Enter") handleApply();
                                                }}
                                                className={styles.couponField}
                                            />
                                            <Button
                                                variant="secondary"
                                                disabled={checkingOut}
                                                onClick={handleApply}
                                                className={styles.couponButton}
                                            >
                                                套用
                                            </Button>
                                        </Stack>

                                        <Button fullWidth loading={checkingOut} onClick={handleCheckout}>
                                            前往結帳
                                        </Button>
                                        <p className={styles.note}>結帳後 30 分鐘內未付款，名額會釋出給候補的人。</p>
                                    </Stack>
                                </CardBody>
                            </Card>
                        </Grid>
                    )}
                </Stack>
            </main>
        </Container>
    );
}
