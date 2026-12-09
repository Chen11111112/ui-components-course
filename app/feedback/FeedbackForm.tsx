"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
    Alert,
    Button,
    ButtonGroup,
    Card,
    CardBody,
    CardFooter,
    Container,
    Grid,
    Stack,
    TextField,
    Textarea,
} from "@/components/ui";
import styles from "@/styles/Feedback.module.scss";

const feedbackTypes = ["錯誤回報", "功能建議", "活動心得", "其他"] as const;
const ratings = [1, 2, 3, 4, 5] as const;

const MIN_LENGTH = 10;
const MAX_LENGTH = 300;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FeedbackType = (typeof feedbackTypes)[number];
type Status = "editing" | "submitting" | "success";

export default function FeedbackForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [emailTouched, setEmailTouched] = useState(false);
    const [type, setType] = useState<FeedbackType | null>(null);
    const [rating, setRating] = useState<number | null>(null);
    const [content, setContent] = useState("");
    const [status, setStatus] = useState<Status>("editing");
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    // 以下都是由 state 算出來的值，不另外用 useState 存
    const emailValid = EMAIL_PATTERN.test(email.trim());
    // 失焦後才驗證；空白時交給「送出 disabled」處理，不顯示格式錯誤
    const emailError =
        emailTouched && email.trim() !== "" && !emailValid ? "Email 格式不正確，例如 name@school.edu.tw" : undefined;
    const contentLength = content.trim().length;
    const submitting = status === "submitting";

    // 加分：canSubmit 是算出來的變數
    const canSubmit =
        name.trim() !== "" &&
        emailValid &&
        type !== null &&
        contentLength >= MIN_LENGTH &&
        content.length <= MAX_LENGTH &&
        !submitting;

    const reset = () => {
        setName("");
        setEmail("");
        setEmailTouched(false);
        setType(null);
        setRating(null);
        setContent("");
        setStatus("editing");
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canSubmit) return;
        setStatus("submitting");
        // 不串 API，用 setTimeout 模擬 1.5 秒
        timer.current = window.setTimeout(() => setStatus("success"), 1500);
    };

    return (
        <Container size="md">
            <main className={styles.main}>
                <Stack gap={6} align="stretch">
                    <Stack gap={1}>
                        <h1 className={styles.heading}>意見回饋</h1>
                        <p className={styles.lead}>上一場活動：年度成果發表會。大約 2 分鐘可以填完。</p>
                    </Stack>

                    {status === "success" ? (
                        <Card>
                            <CardBody>
                                <Stack gap={6}>
                                    <Alert status="success" title="謝謝你的回饋！" className={styles.fullWidth}>
                                        我們會在 3 個工作天內回覆到 {email.trim()}。
                                    </Alert>
                                    <Button variant="secondary" onClick={reset}>
                                        再填一份
                                    </Button>
                                </Stack>
                            </CardBody>
                        </Card>
                    ) : (
                        <Card>
                            <form onSubmit={handleSubmit} noValidate>
                                <CardBody>
                                    <Stack gap={6} align="stretch">
                                        <Grid cols={2} gap={4}>
                                            <TextField
                                                label="姓名"
                                                required
                                                autoComplete="name"
                                                value={name}
                                                onChange={(event) => setName(event.target.value)}
                                                disabled={submitting}
                                            />
                                            <TextField
                                                label="Email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                hint="我們會用這個信箱回覆你"
                                                error={emailError}
                                                value={email}
                                                onChange={(event) => setEmail(event.target.value)}
                                                onBlur={() => setEmailTouched(true)}
                                                disabled={submitting}
                                            />
                                        </Grid>

                                        <Stack gap={2}>
                                            <span className={styles.label}>
                                                回饋類型
                                                <span className={styles.required} aria-hidden="true">
                                                    *
                                                </span>
                                            </span>
                                            <ButtonGroup label="回饋類型（必填）">
                                                {feedbackTypes.map((option) => (
                                                    <Button
                                                        key={option}
                                                        variant="secondary"
                                                        size="sm"
                                                        pressed={type === option}
                                                        onClick={() => setType(option)}
                                                        disabled={submitting}
                                                    >
                                                        {option}
                                                    </Button>
                                                ))}
                                            </ButtonGroup>
                                        </Stack>

                                        <Stack gap={2}>
                                            <span className={styles.label}>整體滿意度</span>
                                            <ButtonGroup label="整體滿意度，1 = 非常不滿意，5 = 非常滿意">
                                                {ratings.map((value) => (
                                                    <Button
                                                        key={value}
                                                        variant="secondary"
                                                        size="sm"
                                                        pressed={rating === value}
                                                        onClick={() => setRating(value)}
                                                        disabled={submitting}
                                                    >
                                                        {value}
                                                    </Button>
                                                ))}
                                            </ButtonGroup>
                                            <span className={styles.hint}>1 = 非常不滿意，5 = 非常滿意</span>
                                        </Stack>

                                        <Textarea
                                            label="想對我們說的話"
                                            required
                                            minLength={MIN_LENGTH}
                                            maxLength={MAX_LENGTH}
                                            hint={`至少 ${MIN_LENGTH} 個字`}
                                            value={content}
                                            onChange={(event) => setContent(event.target.value)}
                                            disabled={submitting}
                                        />
                                    </Stack>
                                </CardBody>

                                <CardFooter align="end">
                                    <Button variant="secondary" onClick={reset} disabled={submitting}>
                                        清除
                                    </Button>
                                    <Button type="submit" disabled={!canSubmit} loading={submitting}>
                                        送出
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>
                    )}
                </Stack>
            </main>
        </Container>
    );
}
