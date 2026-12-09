"use client"
import { ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../cx";
import styles from "./Navbar.module.scss";
import { Container } from "../Layout/Container";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = {
    label: string;
    href: string;
};

type NavbarProps = {
    brand: string;
    items: NavItem[];
    /** 不傳就自動用目前網址判斷哪個連結是目前頁面 */
    currentPath?: string;
    action?: ReactNode;
};

// "/" 只在首頁亮；其他連結在子頁面也算目前頁面（例如 /study-groups/nextjs 也亮「讀書會」）
function isActive(href: string, path: string) {
    if (href === "/") return path === "/";
    return path === href || path.startsWith(`${href}/`);
}

export function Navbar({ brand, items, currentPath, action }: NavbarProps) {
    const pathname = usePathname();
    const path = currentPath ?? pathname;
    const [menuOpen, setMenuOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);
    const menuId = useId();

    useEffect(()=>{
        const keyDown = (event: KeyboardEvent)=>{
            if (event.key === 'Escape') setMenuOpen(false)
        }
        
        const onPointerDown = (event: PointerEvent)=>{
            if (panelRef.current && !panelRef.current.contains(event.target as Node)){
                setMenuOpen(false)
            } 
        }

        document.addEventListener("keydown", keyDown)
        document.addEventListener("pointerdown", onPointerDown)
        return () => {
            document.removeEventListener("keydown", keyDown);
            document.removeEventListener("pointerdown", onPointerDown)
        }

    },[menuOpen])
    return (
        <header className={styles.navbar}>
            <Container>
                <nav className={styles.inner} aria-label="主要導覽" ref={panelRef}>
                    <Link href='/' className={styles.brand}>{brand}</Link>

                    <button
                        type="button"
                        className={styles.menuButton}
                        aria-expanded={menuOpen}
                        aria-controls={menuId}
                        aria-label={menuOpen ? "收合選單" : "展開選單"}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
                    </button>

                    <ul id={menuId} className={cx(styles.links, menuOpen && styles.linksOpen)}>
                        {items.map((item)=> {
                            const active = isActive(item.href, path);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        aria-current={active ? "page" : undefined}
                                        className={cx(styles.link, active && styles.active)}
                                        onClick={()=>setMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                    <div className={styles.action}>{action}</div>
                </nav>
            </Container>
        </header>
    )
}