// lib/navigation.ts
// 全站導覽的唯一來源：每一個頁面都要放在這裡，Navbar 才帶得到
// 新增頁面時只要改這裡；螢幕不夠寬時 Navbar 會自動收進 ☰ 選單
import type { NavItem } from "@/components/ui";

export const primaryNav: NavItem[] = [
    { label: "首頁", href: "/" },
    { label: "編輯器", href: "/editor" },
    { label: "活動", href: "/events" },
    { label: "我的報名", href: "/my-registrations" },
    { label: "讀書會", href: "/study-groups/nextjs" },
    { label: "作業繳交", href: "/assignments" },
    { label: "意見回饋", href: "/feedback" },
];
