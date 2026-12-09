"use client";

import { useMemo, useState } from "react";
import { Button, Card, CardHeader, CardTitle, CardBody, CardFooter, TextField } from "@/components/ui";
import styles from "@/styles/LoginForm.module.scss";

export function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const passwordError = useMemo(() => {
        if (password.length === 0) return undefined;
        if (password.length < 8) {
            return `密碼至少需要 8 個字，目前只有 ${password.length} 個字`;
        }
        return undefined;
    }, [password]);

    return (
        <Card>
            <CardHeader>
                <CardTitle as="h2">登入</CardTitle>
            </CardHeader>
            <CardBody className={styles.fields}>
                <TextField
                    label="Email"
                    type="email"
                    required
                    hint="請使用學校信箱"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                    label="密碼"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={passwordError}
                />
                <TextField label="班級" disabled defaultValue="資管四甲" />
            </CardBody>
            <CardFooter align="stretch">
                <Button type="submit" size="lg" disabled={Boolean(passwordError) || password.length === 0}>
                    登入
                </Button>
            </CardFooter>
        </Card>
    );
}