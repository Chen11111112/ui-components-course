"use client"
import { Button, Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter } from "@/components/ui";
import styles from "@/styles/Pricing.module.scss";

const plans = [
    { name: "免費版", price: "NT$ 0", desc: "個人試用", featured: false },
    { name: "專業版", price: "NT$ 300 / 月", desc: "最多人選擇", featured: true },
    { name: "團隊版", price: "NT$ 900 / 月", desc: "10 人以下團隊", featured: false },
];

export default function PricingPage() {
    return (
        <main className={styles.grid}>
            {plans.map((plan) => (
                <Card key={plan.name} highlighted={plan.featured}>
                    <CardHeader>
                        <CardTitle>{plan.name}</CardTitle>
                        <CardDescription>{plan.desc}</CardDescription>
                    </CardHeader>
                    <CardBody>
                        <p className={styles.price}>{plan.price}</p>
                    </CardBody>
                    <CardFooter align="stretch">
                        <Button variant={plan.featured ? "primary" : "secondary"}>選擇方案</Button>
                    </CardFooter>
                </Card>
            ))}
        </main>
    );
}