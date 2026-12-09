// app/page.tsx
'use client'
import { Alert, Badge, Button, Card, CardBody, CardDescription, CardFooter, CardHeader, CardTitle, Container, Stack, TextField } from "@/components/ui";
import styles from "@/styles/Page.module.scss"

const courses = [
    { title: "React 基礎", desc: "從元件到狀態", level: "入門", featured: false },
    { title: "Next.js 全端", desc: "App Router 與部署", level: "最熱門", featured: true },
    { title: "UIUX 實務", desc: "法則與元件庫", level: "入門", featured: false },
];

export default function Page() {
    return (
        <>
            <Container size="lg">
                <Stack gap={8} className={styles.page} align="stretch">

                    <Alert status="info" title="11 月課程開放報名" autoCloseMs={5000} >
                        早鳥優惠到 11/15 名額有限
                    </Alert>

                    <Stack gap={2}>
                        <h1 className={styles.heading}>從零做出你的前端作品</h1>
                        <p className={styles.lead}>不用等到很厲害才開始，開始了才厲害。</p>
                    </Stack>

                    <Stack direction="horizontal" className={styles.grid} gap={6} >
                        {courses.map((course)=>(
                        <Card key={course.title} highlighted={course.featured}>
                            <CardHeader>
                                <Stack gap={2} direction="horizontal">
                                    <CardTitle>{course.title}</CardTitle>
                                    <Badge status={course.featured ? "warning" : "neutral"}>{course.level}</Badge>
                                </Stack>
                                <CardDescription>{course.desc}</CardDescription>
                            </CardHeader>
                            <CardBody>
                                <p>12 週・每週 3 小時</p>
                            </CardBody>
                            <CardFooter align="stretch">
                                <Button variant={course.featured ? "primary" : "secondary"}>查看課程</Button>
                            </CardFooter>
                        </Card>
                    ))}
                    </Stack>
                
                    <Card>
                            <CardHeader>
                                <CardTitle as="h2">訂閱課程消息</CardTitle>
                            </CardHeader>
                            <CardBody>
                                    <TextField label="Email" type="email" hint="每月最多一封" className={styles.grow} />
                            </CardBody>
                            <CardFooter align="end">
                                <Button>訂閱</Button>
                            </CardFooter>
                    </Card>
                </Stack>
            </Container>
        </>
    );
}