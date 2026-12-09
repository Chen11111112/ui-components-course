import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import styles from "@/styles/StudyGroup.module.scss";
import { getStudyGroup, studyGroups } from "../data";
import StudyGroupDetail from "./StudyGroupDetail";

// Cache Components 下動態路由至少要回傳一組 params
export function generateStaticParams() {
    return studyGroups.map((group) => ({ id: group.id }));
}

export async function generateMetadata({ params }: PageProps<"/study-groups/[id]">) {
    const { id } = await params;
    const group = getStudyGroup(id);
    return { title: group ? group.name : "找不到讀書會" };
}

// 不依賴網址的外框放在 Suspense 外面（App Shell），
// 讀 params 的部分放進 Suspense，換頁時才能先顯示外框
export default function Page({ params }: PageProps<"/study-groups/[id]">) {
    return (
        <Container size="md">
            <main className={styles.main}>
                <Suspense fallback={null}>
                    <GroupContent params={params} />
                </Suspense>
            </main>
        </Container>
    );
}

async function GroupContent({ params }: Pick<PageProps<"/study-groups/[id]">, "params">) {
    const { id } = await params;
    const group = getStudyGroup(id);
    if (!group) notFound();

    return <StudyGroupDetail group={group} />;
}
