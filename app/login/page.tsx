// app/login/page.tsx
import { LoginForm } from "./LoginForm";
import styles from "@/styles/LoginForm.module.scss";

export const metadata = { title: "登入" };

export default function LoginPage() {
    return (
        <main className={styles.page}>
            <LoginForm />
        </main>
    );
}