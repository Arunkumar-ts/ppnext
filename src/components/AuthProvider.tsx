"use client";

import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const hydrateAuth = useAuthStore((state) => state.hydrateAuth);

    useEffect(() => {
        hydrateAuth();
    }, [hydrateAuth]);

    return <>{children}</>;
}
