"use client";

import { usePathname } from "next/navigation";
import Header from "@components/header/header";
import Footer from "@components/footer/footer";

interface CustomLayoutProps {
    children: React.ReactNode;
}

export default function CustomLayout({ children }: CustomLayoutProps) {
    const pathname = usePathname();

    // Routes where we don't want to show header and footer (assessment route group)
    const excludeHeaderFooterRoutes = ["/multistep-form", "/multistep-form/"];

    const shouldShowHeaderFooter = !excludeHeaderFooterRoutes.some((route) => pathname.startsWith(route));

    return (
        <>
            {shouldShowHeaderFooter && <Header />}
            {children}
            {shouldShowHeaderFooter && <Footer />}
        </>
    );
}
