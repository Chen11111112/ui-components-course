import type { Metadata } from "next";
import { LinkButton, Navbar } from "@/components/ui";
import { primaryNav } from "@/lib/navigation";
import "@/styles/globals.scss";

export const metadata: Metadata = {
    title: { default: "HyC 學院", template: "%s｜HyC 學院" },
    description: "從零做出你的前端作品",
};

// Navbar 放在 root layout：每一頁都有同一套導覽，頁面檔案不用自己再放
export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="zh-Hant">
            <body>
                <Navbar
                    brand="HyC 學院"
                    items={primaryNav}
                    action={
                        <LinkButton href="/login" variant="secondary" size="sm">
                            登入
                        </LinkButton>
                    }
                />
                {children}
            </body>
        </html>
    );
}
