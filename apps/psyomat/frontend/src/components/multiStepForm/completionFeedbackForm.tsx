import { Metadata } from "next";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStepContext } from "@context/stepContext";
import ProgressBarHeader from "@components/progressBar/header";
import { BFortfahren } from "@components/button/button";
import LoadingOverlay from "@components/loadingOverlay";
import { assessmentService } from "@services/assessmentService";

export const metadata: Metadata = {
    title: "Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
};

const CompletionFeedbackForm = () => {
    const router = useRouter();
    const { resultData, setAssessmentData, addResultData } = useStepContext();
    const [isValidData, setIsValidData] = useState(true);
    const [clicked, setClicked] = useState(false);
    const [formData, setFormData] = useState({
        message: "",
        email: "",
        rating: "50",
    });
    const [formScore, setFormScore] = useState({ email: "" });
    const [open, setOpen] = useState(false);

    const handleInputChange = (buttonType, value) => {
        const updatedFormData = {
            ...formData,
            message: buttonType === "message" ? value : formData.message,
            email: buttonType === "email" ? value : formData.email,
            rating: buttonType === "rating" ? value : formData.rating,
        };
        const updatedFormScore = {
            ...formScore,
            email: buttonType === "email" ? value : formScore.email,
        };

        setFormData(updatedFormData);
        setFormScore(updatedFormScore);

        // Store assessment data (convert objects to strings for compatibility)
        setAssessmentData({
            assestment_1a_1: JSON.stringify(updatedFormData),
            assestment_1a_2: JSON.stringify(updatedFormScore),
        });
    };

    const onSubmit = async (event) => {
        setOpen(true);
        event.preventDefault();

        const getDateTime = resultData?.find((item) => item.section === "angabenZurAusfuellabsicht");

        const resultItem = {
            DATETIME: new Date().toISOString(),
            section: "abschluss",
            data: {
                MESSAGE: formData?.message,
                EMAIL: formData?.email,
                HELPFULLNESS: formData?.rating,
                TOTALTIME: (new Date().getTime() - new Date(getDateTime?.DATETIME).getTime()).toString(),
            },
        };

        addResultData(resultItem);

        try {
            const response = await assessmentService.saveFormData({
                resultData: [...resultData, resultItem],
            });

            if (response.status === 200) {
                // Note: setPdfData functionality would need to be added to Context if needed
                setOpen(false);
                router.push("/assessment6");
            }
        } catch (error) {
            setOpen(false);
            console.error("Error submitting assessment data:", error);
        }
        // Note: clearAllData functionality would need to be added to Context if needed
    };

    useEffect(() => {
        if (formData.email) {
            const isValidEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g;
            if (isValidEmail.test(formData?.email)) {
                setIsValidData(true);
            } else {
                setIsValidData(false);
            }
        }
    }, [formData.email]);

    return (
        <>
            <ProgressBarHeader percentage={100} />

            <div className="m-auto max-w-[1140px]">
                <div className="m-auto !mt-0 px-[12px] pb-[100px] md:!mt-[64px] md:px-0">
                    <h2 className="p-[20px] text-center text-lg font-bold text-[#282828] md:p-0">Abschluss</h2>

                    <div className="m-auto !mt-[12px] rounded-[8px] md:!mt-[24px] md:w-[90%] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <form className="needs-validation" onSubmit={onSubmit}>
                            <div className="border-b-[1px] border-b-[#D9D9D9] p-[16px] md:p-[24px]">
                                <h6 className="text-base font-normal text-[#646464]">
                                    Möchten Sie uns noch etwas mitteilen?
                                </h6>
                                <textarea
                                    name="message"
                                    id="message"
                                    cols={0}
                                    rows={12}
                                    className="form-control mt-[24px] w-full rounded-[8px] !border-[#D9D9D9] text-base placeholder:text-base placeholder:text-[#646464] focus:border focus:ring-0 lg:w-[595px]"
                                    placeholder="Ihre Nachricht an uns."
                                    value={formData.message}
                                    onChange={(e) => handleInputChange("message", e.target.value)}
                                />
                            </div>

                            <div className="border-b-[1px] border-b-[#D9D9D9] p-[16px] md:p-[24px]">
                                <h6 className="text-base font-normal text-[#646464]">
                                    Optional können Sie Ihre Emailadresse angeben, dann schicken wir Ihnen die
                                    Auswertung als Anlage zu. Darüber hinaus teilen wir Ihre Emailadresse zur
                                    Kommunikation mit uns und unseren Partnern.
                                </h6>
                                <input
                                    type="email"
                                    placeholder=""
                                    className="form-control mt-[24px] w-full rounded-[8px] !border-[#D9D9D9] p-[16px_0px_16px_12px] text-base placeholder:text-base placeholder:font-normal placeholder:text-[#282828] focus:ring-0 lg:w-[595px]"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                />
                                {!isValidData && (
                                    <p className="text-[#EA3B4A]">Bitte geben Sie eine gültige E-Mail-Adresse ein.</p>
                                )}
                            </div>

                            <div className="border-b-[1px] border-b-[#D9D9D9] p-[16px] md:p-[24px]">
                                <h6 className="text-base font-normal text-[#646464]">
                                    Hat Ihnen der Psy-o-mat® weitergeholfen?
                                </h6>
                                <div className="slidecontainer mt-[24px] flex items-center gap-[8px]">
                                    <label
                                        htmlFor="defaultRange"
                                        className="form-label text-[14px] font-normal text-[#282828] md:text-base"
                                    >
                                        Nein
                                    </label>
                                    <div className="w-full rounded-[2px] p-[7px] md:w-auto">
                                        <input
                                            type="range"
                                            min="1"
                                            max="100"
                                            value={formData.rating}
                                            onChange={(e) => handleInputChange("rating", e.target.value)}
                                            className="slider form-control w-full md:w-[399px]"
                                            id="myRange"
                                        />
                                    </div>
                                    <label
                                        htmlFor="defaultRange"
                                        className="label form-label text-[14px] font-normal text-[#282828] md:text-base"
                                    >
                                        Ja
                                    </label>
                                </div>
                                <span className="flex max-w-[500px] items-center justify-center md:max-w-[485px]">
                                    {formData.rating}
                                </span>
                            </div>

                            <div className="flex items-center justify-end p-[24px_2%] md:p-[24px]">
                                {clicked && <BFortfahren isValidData={!clicked} />}
                                {!clicked && (
                                    <BFortfahren
                                        isValidData={isValidData}
                                        onClick={() => {
                                            setClicked(true);
                                            onSubmit(new Event("submit"));
                                        }}
                                    />
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {open && <LoadingOverlay />}
        </>
    );
};

export default CompletionFeedbackForm;
