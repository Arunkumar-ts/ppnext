"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedLayout() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/inventory");
    }, []);

    return null; 
}