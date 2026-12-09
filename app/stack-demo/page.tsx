import { Stack } from "@/components/ui";
import styles from "./page.module.scss";

export const metadata = { title: "Stack 排版示範" };

const aligns = ["start", "center", "stretch"] as const;
const justifies = ["start", "center", "between", "end"] as const;

function Item({ children }: { children: string }) {
    return <span className={styles.item}>{children}</span>;
}

function Items() {
    return (
        <>
            <Item>甲</Item>
            <Item>乙乙</Item>
            <Item>丙</Item>
        </>
    );
}

export default function Page() {
    return (
        <main className={styles.page}>
            <h1>Align 與 Justify</h1>
            <p>外框一樣大。每一組只改一個屬性，另一個固定在 start。</p>

            <section>
                <h2>橫排 · align（管上下）</h2>
                <div className={styles.row}>
                    {aligns.map((align) => (
                        <figure key={align}>
                            <figcaption>align=&quot;{align}&quot;</figcaption>
                            <div className={styles.lane}>
                                <Stack direction="horizontal" align={align} justify="start" gap={2} className={styles.fill}>
                                    <Items />
                                </Stack>
                            </div>
                        </figure>
                    ))}
                </div>
            </section>

            <section>
                <h2>橫排 · justify（管左右）</h2>
                <div className={styles.row}>
                    {justifies.map((justify) => (
                        <figure key={justify}>
                            <figcaption>justify=&quot;{justify}&quot;</figcaption>
                            <div className={styles.lane}>
                                <Stack direction="horizontal" align="start" justify={justify} gap={2} className={styles.fill}>
                                    <Items />
                                </Stack>
                            </div>
                        </figure>
                    ))}
                </div>
            </section>

            <section>
                <h2>直排 · align（管左右）</h2>
                <div className={styles.row}>
                    {aligns.map((align) => (
                        <figure key={align}>
                            <figcaption>align=&quot;{align}&quot;</figcaption>
                            <div className={styles.column}>
                                <Stack direction="vertical" align={align} justify="start" gap={2} className={styles.fill}>
                                    <Items />
                                </Stack>
                            </div>
                        </figure>
                    ))}
                </div>
            </section>

            <section>
                <h2>直排 · justify（管上下）</h2>
                <div className={styles.row}>
                    {justifies.map((justify) => (
                        <figure key={justify}>
                            <figcaption>justify=&quot;{justify}&quot;</figcaption>
                            <div className={styles.column}>
                                <Stack direction="vertical" align="start" justify={justify} gap={2} className={styles.fill}>
                                    <Items />
                                </Stack>
                            </div>
                        </figure>
                    ))}
                </div>
            </section>
        </main>
    );
}
