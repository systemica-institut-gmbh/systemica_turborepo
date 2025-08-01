"use client";

import { useState } from "react";
import Accordion from "@components/accordion/accordion";

const FAQ = () => {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(false);
    const [accordian, setAccordian] = useState(false);
    const [accordian1, setAccordian1] = useState(false);
    const [accordian2, setAccordian2] = useState(false);

    return (
        <div className="m-auto max-w-[1440px]">
            <div className="mt-[40px] pb-[70px] md:mt-[120px] md:pb-[120px]">
                <h1 className="text-center text-[28px] font-bold leading-[47.09px] text-[#282828] md:text-[36px]">
                    Häufig gestellte Fragen
                </h1>
                <p className="my-[16px] px-[20px] pb-[24px] text-center text-base font-normal leading-[24px] text-[#646464] md:px-0">
                    Hier finden Sie häufig gestellte Fragen zum Psy-o-mat®.
                </p>

                <div className="m-auto w-full max-w-[759px] px-[16px] md:px-[28px] lg:px-[56px]">
                    <div
                        className={`m-auto !mt-[24px] rounded-md p-[14px] shadow-[0px_0px_10px_0px_rgba(17,17,17,0.15)] md:p-[16px]`}
                    >
                        <button
                            className="flex w-full items-center justify-between outline-none focus:outline-none"
                            onClick={() => {
                                setActive(!active);
                                setOpen(false);
                                setAccordian(false);
                                setAccordian1(false);
                                setAccordian2(false);
                            }}
                        >
                            <Accordion
                                title="Ist der Psy-o-mat® wirklich kostenfrei? "
                                content="Ja. Der Psy-o-mat® ist komplett kostenfrei. Da in die Entwicklung des Psy-o-mat® jedoch viel Zeit geflossen ist und wir ihn auch ständig weiterentwickeln, erbeten wir uns als Entschädigung, dass Sie ein paar zusätzliche Items beantworten, die wir wissenschaftlich verwerten können."
                                className="text-left text-base font-normal md:text-[20px]"
                            />
                        </button>
                    </div>
                    <div className="m-auto !mt-[24px] rounded-md p-[14px] shadow-[0px_0px_10px_0px_rgba(17,17,17,0.15)] md:p-[16px]">
                        <button
                            className="flex w-full items-center justify-between outline-none focus:outline-none"
                            onClick={() => {
                                setOpen(!open);
                                setActive(false);
                                setAccordian(false);
                                setAccordian1(false);
                                setAccordian2(false);
                            }}
                        >
                            <Accordion
                                title="Wie erfolgt die Auswertung?"
                                content="Der Psy-o-mat® besteht aus verschiedenen Abschnitten:
           Zu Beginn erfolgt die gezielte Abfrage notwendiger sozialdemographischer Angaben. Danach folgen wenige kognitive Items. Im Anschluss bearbeiten Sie einen etablierten Persönlichkeitstest, bevor Sie die Übereinstimmungsfragen zu den verschiedenen psychotherapeutischen Schulen beantworten. Zum Abschluss bekommen Sie eine vollständige Ergebnisübersicht, die Sie auch als PDF-Export downloaden können."
                                className="text-left text-base font-normal md:text-[20px]"
                            />
                        </button>
                    </div>
                    <div className="m-auto !mt-[24px] rounded-md p-[14px] shadow-[0px_0px_10px_0px_rgba(17,17,17,0.15)] md:p-[16px]">
                        <button
                            className="flex w-full items-center justify-between outline-none focus:outline-none"
                            onClick={() => {
                                setAccordian(!accordian);
                                setOpen(false);
                                setActive(false);
                                setAccordian1(false);
                                setAccordian2(false);
                            }}
                        >
                            <Accordion
                                title="Kann ich den Psy-o-mat® wiederholen?"
                                content="Ja. Sie können den Psy-o-mat® mehrfach absolvieren. Geben Sie hierzu bitte bei den sozialdemographischen Fragen an, dass Sie ihn nicht zum ersten Mal machen."
                                className="text-left text-base font-normal md:text-[20px]"
                            />
                        </button>
                    </div>
                    <div className="m-auto !mt-[24px] rounded-md p-[14px] shadow-[0px_0px_10px_0px_rgba(17,17,17,0.15)] md:p-[16px]">
                        <button
                            className="flex w-full items-center justify-between outline-none focus:outline-none"
                            onClick={() => {
                                setAccordian1(!accordian1);
                                setOpen(false);
                                setActive(false);
                                setAccordian(false);
                                setAccordian2(false);
                            }}
                        >
                            <Accordion
                                title="Wobei kann mir der Psy-o-mat® helfen?"
                                content="Der Psy-o-mat® dient als Entscheidungshilfe bei der Wahl des passenden Richtlinienverfahrens für die psychotherapeutische Aus- oder Weiterbildung. Hierzu haben wir mit erfahrenen Expert:innen unterschiedlicher therapeutischer Schulen, Items entwickelt, die Ihnen Ihre Übereinstimmung mit den verschiedenen psychotherapeutischen Verfahren aufzeigen."
                                className="text-left text-base font-normal md:text-[20px]"
                            />
                        </button>
                    </div>
                    <div className="m-auto !mt-[24px] rounded-md p-[14px] shadow-[0px_0px_10px_0px_rgba(17,17,17,0.15)] md:p-[16px]">
                        <button
                            className="flex w-full items-center justify-between outline-none focus:outline-none"
                            onClick={() => {
                                setAccordian2(!accordian2);
                                setOpen(false);
                                setActive(false);
                                setAccordian(false);
                                setAccordian1(false);
                            }}
                        >
                            <Accordion
                                title="Wie lange dauert die Bearbeitung?"
                                content="Den Psy-o-mat® sollten Sie in einer ruhigen und störungsfreien Umgebung absolvieren. Für die konzentrierte Bearbeitung sollten Sie maximal 30-60 Minuten einplanen."
                                className="text-left text-base font-normal md:text-[20px]"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default FAQ;
