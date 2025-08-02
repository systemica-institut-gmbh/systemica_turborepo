import React from "react";
import { Metadata } from "next";
import ContactForm from "@components/contactForm";

export const metadata: Metadata = {
    title: "Kontakt - Psyomat",
    description: "Für Fragen, Anmerkungen und Weiteres können Sie unser Kontaktformular verwenden.",
    keywords: "kontakt, psy-o-mat, kontaktformular",
    openGraph: {
        title: "Kontakt - Psyomat",
        description: "Für Fragen, Anmerkungen und Weiteres können Sie unser Kontaktformular verwenden.",
        type: "website",
        url: "/kontakt",
    },
    twitter: {
        card: "summary_large_image",
        title: "Kontakt - Psyomat",
        description: "Für Fragen, Anmerkungen und Weiteres können Sie unser Kontaktformular verwenden.",
    },
};

const Kontakt = () => {
    return (
        <>
            <div className="bg-[#F8F9FA] pt-[38px] md:pt-[53px]">
                <div className="m-auto max-w-[1440px] pb-[40px] pt-[40px] text-center md:pb-[76px] md:pt-[80px]">
                    <h1 className="mb-[12px] text-[30px] font-bold text-[#282828] md:text-[38px]">Kontakt</h1>
                    <p className="m-auto max-w-[330px] text-base font-normal leading-[24px] text-[#646464]">
                        Für Fragen, Anmerkungen und Weiteres
                        <br />
                        können Sie unser Kontaktformular verwenden.
                    </p>
                </div>
            </div>

            <ContactForm />
        </>
    );
};

export default Kontakt;
