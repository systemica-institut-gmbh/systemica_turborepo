import Footer from "@components/footer/footer";
import Header from "@components/header/header";

export default function TherapiesLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <div className="main-content">{children}</div>
            <Footer />
        </>
    );
}
