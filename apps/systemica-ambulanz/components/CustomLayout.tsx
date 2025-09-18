"use client";

import { usePathname } from "next/navigation";

import Header from "@/components/header";
import Footer from "@/components/footer";
import ToastSetup from "@/components/custom/ToastSetup";
import CookieBox from "@/components/cookieBox";

const pathsNotToShowCookieBox = ["/cookie"];

export default function CustomLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();

    return (
        <>
            <ToastSetup />
            {!pathsNotToShowCookieBox.includes(pathname) && <CookieBox />}
            <Header />
            <main className="bg-[#F8F9Fa] pt-[3.5rem]">{children}</main>
            <Footer />
        </>
    );
}
