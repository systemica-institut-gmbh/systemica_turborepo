import { useEffect, useState } from "react";
import { useStepContext } from "../../context/stepContext";
import { Metadata } from "next";
import ProgressBarHeader from "@components/progressBar/header";
import { BFortfahren } from "@components/button/button";

export const metadata: Metadata = {
    title: "Einverständnis zur Teilnahme am Psy-o-mat®",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    keywords: "Einverständnis zur Teilnahme am Psy-o-mat®",
    openGraph: {
        title: "Einverständnis zur Teilnahme am Psy-o-mat®",
        description:
            "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
        type: "website",
        url: "/multistep-form",
    },
    twitter: {
        card: "summary_large_image",
        title: "Einverständnis zur Teilnahme am Psy-o-mat®",
        description:
            "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    },
};

const ConsentForm = () => {
    const { activeStep, nextStep, setAssessmentData, addResultData } = useStepContext();
    const [isEinverstanden, setIsEinverstanden] = useState(false);
    const [isVerstehe, setIsVerstehe] = useState(false);
    const [isValidData, setIsValidData] = useState(false);
    const [formData, setFormData] = useState({
        assestment_1a_1: "",
        assestment_1a_2: "",
    });

    const onSubmit = (event) => {
        event.preventDefault();

        // Store form data in context
        setAssessmentData({ ...formData });

        // Store result data in context
        const resultData = {
            DATETIME: new Date().toISOString(),
            section: "angabenZurAusfuellabsicht",
            data: {
                ANONYM1: formData?.assestment_1a_1 === "yes" ? "ja" : "nein",
                ANONYM2: formData?.assestment_1a_2 === "yes" ? "ja" : "nein",
            },
        };
        addResultData(resultData);

        // Move to next step
        nextStep();

        // Reset form data
        setFormData({
            assestment_1a_1: "",
            assestment_1a_2: "",
        });
    };

    useEffect(() => {
        if (isEinverstanden && isVerstehe) {
            setIsValidData(true);
            setFormData({
                ...formData,
                assestment_1a_1: isEinverstanden ? "yes" : "",
                assestment_1a_2: isVerstehe ? "yes" : "",
            });
        } else {
            setIsValidData(false);
        }
    }, [isVerstehe, isEinverstanden]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeStep]);

    return (
        <>
            <ProgressBarHeader percentage={10} />

            <div className="m-auto max-w-[1140px]">
                <div className="mx-auto !mt-[30px] mb-[4rem] px-[12px] py-[10px] md:!mt-[64px] md:mb-[120px] md:px-0 md:py-0">
                    <h2 className="px-[16px] text-left text-lg font-bold text-[#282828] md:px-0 md:text-center">
                        Einverständnis zur Teilnahme am Psy-o-mat®
                    </h2>
                    <div className="m-auto rounded-[8px] md:!mt-[24px] md:w-[90%] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <form className="needs-validation" noValidate onSubmit={onSubmit}>
                            <div className="border-b-[1px] border-b-[#D9D9D9] p-[16px] md:p-[24px]">
                                <h6 className="mb-[9px] text-lg font-semibold text-[#282828]">
                                    Einverständniserklärung
                                </h6>
                                <span className="mt-[12px] text-base font-semibold text-[#565656]">Psy-o-mat®</span>
                                <p className="mt-[12px] max-w-[1000px] text-base font-normal text-[#646464]">
                                    Ich bin über den Psy-o-mat® ausreichend informiert. Art, Umfang und Bedeutung der
                                    Studie, das Studienziel, die Studienlänge und weitere studienbedingte Erfordernisse
                                    wurden genau und verständlich dargelegt. Ich hatte ausreichend Zeit, mich für oder
                                    gegen eine Teilnahme am Psy-o-mat® zu entscheiden und bin mir bewusst, dass meine
                                    Teilnahme freiwillig erfolgt und jederzeit beendet werden kann.
                                </p>
                                <p className="mt-[20px] max-w-[1000px] text-base font-normal text-[#646464]">
                                    Ich bin damit einverstanden, dass die im Rahmen der Befragung erhobenen Daten in
                                    anonymisierter Form aufgezeichnet und für wissenschaftliche Zwecke verarbeitet
                                    werden. Ein Rückschluss auf meine Person ist dabei nicht möglich. Bei einer späteren
                                    Veröffentlichung wird aus den Daten nicht hervorgehen, wer an dem Psy-o-mat®
                                    teilgenommen hat. Ich bin mir bewusst, dass eine einmal erteilte Einwilligung zur
                                    Erhebung und Verarbeitung meiner Daten unwiderruflich ist, da eine
                                    teilnehmer:innenbezogene Löschung unmöglich ist.
                                </p>
                            </div>
                            <label
                                htmlFor="IchBinEinverstanden"
                                className="flex gap-[12px] border-b-[1px] border-b-[#D9D9D9] p-[12px] hover:bg-[#FFF1DD] md:p-[24px]"
                            >
                                <label className="check-one">
                                    <input
                                        type="checkbox"
                                        id="IchBinEinverstanden"
                                        checked={isEinverstanden}
                                        onChange={() => setIsEinverstanden(!isEinverstanden)}
                                    />
                                    <span className="checkmark-one"></span>
                                </label>
                                <label
                                    htmlFor="IchBinEinverstanden"
                                    className="form-check-label ml-[20px] max-w-[622px] text-base font-normal text-[#646464]"
                                >
                                    Ich bin einverstanden, dass die von mir erhobenen Daten in anonymisierter Form auf
                                    den Servern von Psy-o-mat® aufgezeichnet werden.
                                </label>
                            </label>

                            <label
                                htmlFor="IchVerstehe"
                                className="flex gap-[12px] border-b-0 border-b-[#D9D9D9] p-[12px] hover:bg-[#FFF1DD] md:border-b-[1px] md:p-[24px]"
                            >
                                <label className="check-one">
                                    <input
                                        type="checkbox"
                                        id="IchVerstehe"
                                        checked={isVerstehe}
                                        onChange={() => setIsVerstehe(!isVerstehe)}
                                    />
                                    <span className="checkmark-one"></span>
                                </label>
                                <label
                                    htmlFor="IchVerstehe"
                                    className="form-check-label ml-[20px] max-w-[622px] text-base font-normal text-[#646464]"
                                >
                                    Ich verstehe, dass die Einwilligung zur Erhebung und Verarbeitung meiner Daten
                                    unwiderruflich ist, da durch die Anonymisierung keine teilnehmerbezogene Löschung
                                    durchgeführt werden kann.
                                </label>
                            </label>

                            <div className="flex items-center justify-end p-[24px_2%]">
                                <BFortfahren isValidData={isValidData} />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};
export default ConsentForm;
