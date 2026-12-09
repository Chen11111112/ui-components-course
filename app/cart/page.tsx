import type { Metadata } from "next";
import Cart from "./Cart";

export const metadata: Metadata = {
    title: "購物車",
    robots: { index: false, follow: false },
};

export default function Page() {
    return <Cart />;
}
