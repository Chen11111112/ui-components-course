// app/register/RegisterForm.tsx
"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import {
    Button,
    Card,
    CardBody,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    LinkButton,
    Textarea,
    TextField,
} from "@/components/ui";
import styles from "@/styles/Register.module.scss";

const emptyForm = { name: "", studentId: "", email: "", phone: "", note: "" };

export function RegisterForm() {
    const [form, setForm] = useState(emptyForm);
    const [status, setStatus] = useState<"editing" | "submitting" | "done">("editing");

    const update =
        (key: keyof typeof emptyForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setForm((prev) => ({ ...prev, [key]: e.target.value }));

    const emailError = useMemo(() => {
        if (!form.email) return undefined;
        if (!form.email.includes("@")) return "Email 格式不正確，請包含 @，例如 name@school.edu.tw";
        return undefined;
    }, [form.email]);

    const canSubmit = Boolean(form.name && form.studentId && form.email) && !emailError;

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("submitting");
        window.setTimeout(() => setStatus("done"), 1500);
    };

    if (status === "done") {
        return (
            <Card>
                <CardHeader>
                    <CardTitle as="h2">報名成功</CardTitle>
                    <CardDescription>確認信已寄到 {form.email}。</CardDescription>
                </CardHeader>
                <CardFooter align="end">
                    <LinkButton href="/events" variant="secondary">回活動列表</LinkButton>
                </CardFooter>
            </Card>
        );
    }

    return (
        <Card>
            <form onSubmit={submit}>
                <CardHeader>
                    <CardTitle as="h2">報名：React 工作坊</CardTitle>
                    <CardDescription>11/23（六）13:00・BIRC 會議室</CardDescription>
                </CardHeader>
                <CardBody className={styles.fields}>
                    <div className={styles.row}>
                        <TextField label="姓名" required value={form.name} onChange={update("name")} />
                        <TextField
                            label="學號"
                            required
                            hint="例如 B11203001"
                            value={form.studentId}
                            onChange={update("studentId")}
                        />
                    </div>
                    <TextField
                        label="Email"
                        type="email"
                        required
                        hint="請使用學校信箱"
                        value={form.email}
                        onChange={update("email")}
                        error={emailError}
                    />
                    <TextField label="手機" type="tel" value={form.phone} onChange={update("phone")} />
                    <Textarea
                        label="備註"
                        hint="飲食禁忌、需要協助的事項"
                        maxLength={200}
                        value={form.note}
                        onChange={update("note")}
                    />
                </CardBody>
                <CardFooter align="end">
                    <LinkButton href="/events" variant="secondary">取消</LinkButton>
                    <Button type="submit" loading={status === "submitting"} disabled={!canSubmit}>
                        送出報名
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
