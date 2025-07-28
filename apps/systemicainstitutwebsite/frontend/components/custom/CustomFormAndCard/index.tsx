import { FormInputGroupType, SectionCardType } from "@interfaces/index";
import ContactForm from "../ContactForm";
import Heading from "../Heading";
import { SectionCard } from "../dataComponentMapper";
import { formInputGroups, sectionCardData } from "./data";
import { submissionEmailMap } from "@utils/lib";

interface CustomFormAndCardProps {
    heading?: string;
    text?: string;
    inputs?: FormInputGroupType[];
    hasUpload?: boolean;
    sendBtnText?: string;
    cardHeading?: string;
    card?: SectionCardType;
    submissionEmail?: string;
}

const CustomFormAndCard = ({
    heading = "Ihre Bewerbung",
    text = "Für Ihre Bewerbung senden Sie uns bitte Ihren tabellarischen Lebenslauf und Ihr Diplom- oder Masterzeugnis. Ein Motivationsschreiben ist optional.",
    inputs = formInputGroups,
    hasUpload = true,
    sendBtnText = "Bewerbung absenden",
    cardHeading = "Ihre Ansprechpartnerin",
    card = sectionCardData,
    submissionEmail = submissionEmailMap.default,
}: CustomFormAndCardProps) => {
    return (
        <div className="bg-[#f8f9fa] pb-10 pt-5 md:pb-0">
            <section className="mx-auto w-full max-w-6xl gap-x-10 md:grid md:grid-cols-5 lg:gap-x-16">
                <div className="mb-4 max-w-3xl px-4 pt-4 md:col-span-5">
                    <Heading text={heading} size="text-2xl" mdSize="md:text-4xl" />
                    <p className="md:text-lg">{text}</p>
                </div>
            </section>

            <section className="mx-auto w-full max-w-6xl gap-x-10 md:grid md:grid-cols-6 lg:gap-x-16">
                <div className="md:col-span-4">
                    <ContactForm
                        btnText={sendBtnText}
                        inputs={inputs}
                        upload={hasUpload}
                        submissionEmail={submissionEmail}
                    />
                </div>

                <div className="mb-8 px-4 md:col-span-2">
                    <Heading text={cardHeading} size="text-xl" mdSize="md:text-xl" />
                    <SectionCard card={card} bottomImage={true} customClasses="bg-white" />
                </div>
            </section>
        </div>
    );
};

export default CustomFormAndCard;
