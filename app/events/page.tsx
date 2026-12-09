// app/events/page.tsx
import {
    Button,
    Card,
    CardBody,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardImage,
    CardTitle,
    LinkButton,
} from "@/components/ui";
import { SaveButton } from "./SaveButton";
import styles from "@/styles/Events.module.scss";

export const metadata = { title: "本月活動" };

const featured = {
    title: "年度成果發表會",
    date: "12/14（六）13:30",
    place: "國際會議廳",
    desc: "各組展示這學期做的作品，現場開放試玩與交流。",
    image: "https://picsum.photos/seed/showcase/800/600",
};

const events = [
    { id: "react", title: "React 工作坊", date: "11/23（六）13:00", place: "BIRC 會議室", seats: "剩 5 個名額", full: false },
    { id: "uiux", title: "UIUX 講座", date: "11/27（三）19:00", place: "線上", seats: "剩 32 個名額", full: false },
    { id: "figma", title: "Figma 實作", date: "11/30（六）10:00", place: "電腦教室 A", seats: "名額已滿", full: true },
];

export default function EventsPage() {
    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <h1>本月活動</h1>
                <p>報名後會收到確認信，活動前一天再提醒一次。</p>
            </header>

            <Card orientation="horizontal" highlighted>
                <CardImage src={featured.image} alt="去年成果發表會的現場" />
                <CardContent>
                    <CardHeader>
                        <CardTitle as="h2">{featured.title}</CardTitle>
                        <CardDescription>{featured.date}・{featured.place}</CardDescription>
                    </CardHeader>
                    <CardBody>
                        <p>{featured.desc}</p>
                    </CardBody>
                    <CardFooter align="end">
                        <SaveButton />
                        <LinkButton href="/register">報名</LinkButton>
                    </CardFooter>
                </CardContent>
            </Card>

            <div className={styles.grid}>
                {events.map((event) => (
                    <Card key={event.id}>
                        <CardImage
                            src={`https://picsum.photos/seed/${event.id}/640/360`}
                            alt={`${event.title}的活動照片`}
                        />
                        <CardHeader>
                            <CardTitle as="h2">{event.title}</CardTitle>
                            <CardDescription>{event.date}・{event.place}</CardDescription>
                        </CardHeader>
                        <CardBody>
                            <p>{event.seats}</p>
                        </CardBody>
                        <CardFooter align="end">
                            <SaveButton />
                            {event.full ? <Button disabled>已額滿</Button> : <LinkButton href="/register">報名</LinkButton>}
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </main>
    );
}