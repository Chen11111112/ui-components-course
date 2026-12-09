// app/events/SaveButton.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

export function SaveButton() {
    const [saved, setSaved] = useState(false);

    return (
        <Button variant="secondary" pressed={saved} onClick={() => setSaved((s) => !s)}>
            <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
            收藏
        </Button>
    );
}