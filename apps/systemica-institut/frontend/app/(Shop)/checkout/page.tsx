import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Institut - Curriculum",
    description: "Systemica Institut Curriculum",
};

const Curriculum = () => {
    return (
        <div className="grid gap-2 bg-[#fff] pb-12">
            {/* @ts-ignore */}
            <systemica-checkout />
        </div>
    );
};

export default Curriculum;
