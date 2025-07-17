"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StepsLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();

    useEffect(() => {
        if (
            typeof window !== "undefined" &&
            (!localStorage.getItem("dia-user-data") || !localStorage.getItem("dia-loggedin"))
        ) {
            router.replace("/");
        }
    }, [router]);

    return <>{children}</>;
} 