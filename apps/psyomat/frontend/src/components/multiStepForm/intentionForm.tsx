import React, { useEffect, useState } from "react";
import { useStepContext } from "@context/stepContext";
import ProgressBarHeader from "@components/progressBar/header";
import { BFortfahren, SelectionButton } from "@components/button/button";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    openGraph: {
        title: "Psyomat",
        description:
            "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    },
    twitter: {
        card: "summary_large_image",
        title: "Psyomat",
        description:
            "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
    },
};

const IntentionForm = () => {
    const { activeStep, nextStep, setAssessmentData, resultData, addResultData } = useStepContext();
    const [isValidData, setIsValidData] = useState(false);
    const [formData, setFormData] = useState({
        view_only: "",
        new_user: "",
    });

    const handleButtonClick = (buttonType, value) => {
        setFormData({
            ...formData,
            view_only: buttonType === "view_only" ? value : formData.view_only,
            new_user: buttonType === "new_user" ? value : formData.new_user,
        });
    };

    const handleSubmit = () => {
        setAssessmentData({
            assestment_1a_1: formData.view_only,
            assestment_1a_2: formData.new_user,
        });
        nextStep();
        const desiredIndex = resultData.findIndex((item) => item.section === "angabenZurAusfuellabsicht");

        if (desiredIndex !== -1) {
            const updatedData = {
                ...resultData[desiredIndex].data,
                VIEWONLY: formData?.view_only === "yes" ? "ja" : "nein",
                NEWUSER: formData?.new_user === "yes" ? "ja" : "nein",
            };

            const updatedObject = {
                ...resultData[desiredIndex],
                data: updatedData,
            };

            const updatedResultData = [...resultData];
            updatedResultData[desiredIndex] = updatedObject;

            // Since we don't have setResultData, we'll add the updated object
            addResultData(updatedObject);
        }

        setFormData({
            view_only: "",
            new_user: "",
        });
    };

    useEffect(() => {
        if (formData.view_only.trim() !== "" && formData.new_user.trim() !== "") {
            setIsValidData(true);
        } else {
            setIsValidData(false);
        }
    }, [formData]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeStep]);

    return (
        <>
            <ProgressBarHeader percentage={15} />

            <div className="m-auto max-w-[1140px]">
                <div className="mx-auto !mt-[30px] mb-[136px] px-[12px] md:!mt-[64px] md:px-0">
                    <h2 className="mt-[30px] px-[16px] text-left text-lg font-bold text-[#282828] md:mt-0 md:px-0 md:text-center">
                        Abfrage Ihrer Ausfüllabsicht
                    </h2>

                    <div className="m-auto rounded-[8px] md:!mt-[24px] md:w-[90%] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <div className="mb-[12px] border-b-[1px] border-b-[#D9D9D9] p-[12px] pb-[16px] md:p-[24px]">
                            <p className="text-base font-normal text-[#646464]">
                                Ich möchte möchte mir den Psy-o-mat® und seine Fragen nur mal ansehen und nicht
                                sorgfältig bearbeiten.
                            </p>
                            <div className="mt-[24px] grid grid-cols-1 items-center gap-[20px] md:grid-cols-2 lg:grid-cols-3">
                                <SelectionButton
                                    text="ja"
                                    isSelected={formData.view_only === "ja"}
                                    onClick={() => handleButtonClick("view_only", "ja")}
                                />
                                <SelectionButton
                                    text="nein"
                                    isSelected={formData.view_only === "nein"}
                                    onClick={() => handleButtonClick("view_only", "nein")}
                                />
                            </div>
                        </div>

                        <div className="border-b-0 border-b-[#D9D9D9] p-[12px] md:border-b-[1px] md:p-[24px]">
                            <p className="text-base font-normal text-[#646464]">
                                Ich führe den Psy-o-mat® zum ersten Mal durch.
                            </p>
                            <div className="mt-[24px] grid grid-cols-1 items-center gap-[20px] md:grid-cols-2 lg:grid-cols-3">
                                <SelectionButton
                                    text="ja"
                                    isSelected={formData.new_user === "ja"}
                                    onClick={() => handleButtonClick("new_user", "ja")}
                                />
                                <SelectionButton
                                    text="nein"
                                    isSelected={formData.new_user === "nein"}
                                    onClick={() => handleButtonClick("new_user", "nein")}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end p-[24px_2%] md:p-[24px]">
                            <BFortfahren isValidData={isValidData} onClick={handleSubmit} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default IntentionForm;
