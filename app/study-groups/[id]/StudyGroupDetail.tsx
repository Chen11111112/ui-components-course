"use client";

import { useEffect, useRef, useState } from "react";
import {
    Alert,
    Badge,
    Button,
    Card,
    CardBody,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardImagePlaceholder,
    CardTitle,
    Grid,
    Icon,
    Stack,
} from "@/components/ui";
import styles from "@/styles/StudyGroup.module.scss";
import type { StudyGroup } from "../data";

type JoinStatus = "idle" | "loading" | "joined" | "waitlisted";

export default function StudyGroupDetail({ group }: { group: StudyGroup }) {
    // 加分：成員是 state，加入後人數會跟著變
    const [members, setMembers] = useState(group.members);
    const [joinStatus, setJoinStatus] = useState<JoinStatus>("idle");
    const [following, setFollowing] = useState(false);
    const [notice, setNotice] = useState<{ title: string; body: string } | null>(null);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    // 由 state 算出來，不另外存
    const isFull = members.length >= group.capacity;

    const handleJoin = () => {
        const joiningWaitlist = isFull;
        setJoinStatus("loading");
        timer.current = window.setTimeout(() => {
            if (joiningWaitlist) {
                setJoinStatus("waitlisted");
                setNotice({ title: `已加入 ${group.name} 候補`, body: "有人退出時會第一個通知你。" });
            } else {
                setMembers((prev) => [...prev, "你"]);
                setJoinStatus("joined");
                setNotice({ title: `已加入 ${group.name}`, body: group.joinedMessage });
            }
        }, 1000);
    };

    const joinButton = (() => {
        switch (joinStatus) {
            case "loading":
                return <Button loading>加入中</Button>;
            case "joined":
                return <Button disabled>已加入</Button>;
            case "waitlisted":
                return (
                    <Button variant="secondary" disabled>
                        已在候補名單
                    </Button>
                );
            default:
                return isFull ? (
                    <Button variant="secondary" onClick={handleJoin}>
                        加入候補
                    </Button>
                ) : (
                    <Button onClick={handleJoin}>加入</Button>
                );
        }
    })();

    return (
        <Stack gap={8} align="stretch">
            {notice && (
                <Alert status="success" title={notice.title} dismissible onDismiss={() => setNotice(null)}>
                    {notice.body}
                </Alert>
            )}

            <Card orientation="horizontal">
                <CardImagePlaceholder role="img" aria-label={`${group.name}封面`}>
                    讀書會封面
                </CardImagePlaceholder>
                <CardContent>
                    <CardHeader>
                        <Stack direction="horizontal" gap={2} align="center">
                            <CardTitle as="h1">{group.name}</CardTitle>
                            {isFull ? (
                                <Badge status="neutral" dot>
                                    已額滿
                                </Badge>
                            ) : (
                                <Badge status="success" dot>
                                    招募中
                                </Badge>
                            )}
                        </Stack>
                        <CardDescription>{group.schedule}</CardDescription>
                    </CardHeader>
                    <CardBody>
                        <p className={styles.text}>{group.description}</p>
                    </CardBody>
                    <CardFooter align="end">
                        <Button
                            variant="secondary"
                            pressed={following}
                            onClick={() => setFollowing((value) => !value)}
                        >
                            <Icon name={following ? "heartFill" : "heart"} />
                            {following ? "已追蹤" : "追蹤"}
                        </Button>
                        {joinButton}
                    </CardFooter>
                </CardContent>
            </Card>

            <Grid cols={2} gap={6}>
                <Card>
                    <CardHeader>
                        <CardTitle as="h2">本週進度</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <p className={styles.text}>{group.progress}</p>
                    </CardBody>
                </Card>

                <Card>
                    <CardHeader>
                        <Stack direction="horizontal" gap={2} align="center">
                            <CardTitle as="h2">成員</CardTitle>
                            <span className={styles.count}>
                                {members.length} / {group.capacity}
                            </span>
                        </Stack>
                    </CardHeader>
                    <CardBody>
                        <Stack direction="horizontal" gap={2}>
                            {members.map((member) => (
                                <Badge key={member} status="neutral" dot>
                                    {member}
                                </Badge>
                            ))}
                        </Stack>
                    </CardBody>
                </Card>
            </Grid>
        </Stack>
    );
}
