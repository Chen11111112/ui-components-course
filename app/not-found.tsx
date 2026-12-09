import { Container, LinkButton, Stack } from "@/components/ui";
import styles from "@/styles/NotFound.module.scss";

export const metadata = { title: "找不到頁面" };

// 網址打錯時仍然保留 Navbar（在 layout 裡），再給一個回首頁的出口
export default function NotFound() {
    return (
        <Container size="sm">
            <main className={styles.main}>
                <Stack gap={4} align="center">
                    <p className={styles.code}>404</p>
                    <h1 className={styles.heading}>找不到這個頁面</h1>
                    <p className={styles.lead}>網址可能打錯了，或頁面已經移走。可以從上方選單前往其他頁面。</p>
                    <LinkButton href="/">回首頁</LinkButton>
                </Stack>
            </main>
        </Container>
    );
}
