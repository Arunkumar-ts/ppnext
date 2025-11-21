"use client";

import Loading from "@/components/common/Loading";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, hydrated } = useAuthStore();

  useEffect(() => {
    if (!hydrated) return;

    if (isAuthenticated) {
      router.replace("/inventory");
    } else {
      router.replace("/login");
    }
  }, [hydrated, isAuthenticated]);

  return <Loading/>;
}
