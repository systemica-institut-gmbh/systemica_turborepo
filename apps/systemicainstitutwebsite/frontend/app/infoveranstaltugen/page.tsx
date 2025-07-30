import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Institut - Infoveranstaltugen",
    description: "Systemica Institut Infoveranstaltugen",
};

const Infoveranstaltugen = () => {
    return (
        <div className="grid gap-2 bg-[#fff]">
            <section className="px-4 py-4 lg:px-8 lg:py-16">
                {/* @ts-ignore */}
                <systemica-calendar info />
            </section>
        </div>
    );
};

export default Infoveranstaltugen;
