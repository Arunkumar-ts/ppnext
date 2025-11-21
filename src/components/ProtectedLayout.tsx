"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";
import Loading from "./common/Loading";

export default function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { isAuthenticated, hydrated } = useAuthStore();

    useEffect(() => {
        if (hydrated && !isAuthenticated) {
            router.replace("/login");
        }
    }, [hydrated, isAuthenticated, router]);

    if (!hydrated) return <Loading></Loading>;

    return isAuthenticated ? <>{children}</> : null;
}
