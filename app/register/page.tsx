// app/register/page.tsx
import { RegisterForm } from "./RegisterForm";
import styles from "@/styles/Register.module.scss";

export const metadata = { title: "活動報名" };

export default function RegisterPage() {
    return (
        <main className={styles.page}>
            <RegisterForm />
        </main>
    );
}
