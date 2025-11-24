"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import ToastSetup from "@/components/custom/ToastSetup";

export default function CustomLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <ToastSetup />
            <Header />
            <main className="bg-[#F8F9Fa] pt-[3.5rem]">{children}</main>
            <Footer />
        </>
    );
}
