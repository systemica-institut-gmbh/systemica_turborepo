import React, { useEffect, useState } from "react";
import ProgressBarHeader from "@components/progressBar/header";
import { BFortfahren, SelectionButton } from "@components/button/button";
import { Metadata } from "next";
import { useStepContext } from "@context/stepContext";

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

const PersonalInfoForm = () => {
    const { activeStep, nextStep, setAssessmentData, addResultData } = useStepContext();
    const [formData, setFormData] = useState({
        gender: "",
        age: "",
        placeOfDegree: "",
        interest: [],
        interest2: [],
        age_group: [],
        training: "",
    });

    const [isShow, setIsShow] = useState(false);
    const [isValidData, setIsValidData] = useState(true);

    const handleGenderClick = (value) => {
        setFormData({ ...formData, gender: value });
    };

    const handleAgeChange = (event) => {
        if (event?.target?.value) {
            if (parseInt(event?.target?.value) > 0 && parseInt(event?.target?.value) <= 100) {
                setIsValidData(true);
            } else {
                setIsValidData(false);
            }
        } else {
            setIsValidData(true);
        }
        setFormData({ ...formData, age: event.target.value });
    };

    const handlePlaceOfDegreeClick = (value) => {
        setFormData({ ...formData, placeOfDegree: value });
    };

    const handleInterestClick = (value) => {
        const updatedInterest = formData.interest.includes(value)
            ? formData.interest.filter((item) => item !== value)
            : [...formData.interest, value];

        setFormData({ ...formData, interest: updatedInterest });
    };
    const handleInterest2Click = (value) => {
        const updatedInterest = formData.interest2.includes(value)
            ? formData.interest2.filter((item) => item !== value)
            : [...formData.interest2, value];

        setFormData({ ...formData, interest2: updatedInterest });
    };

    const handleage_groupClick = (value) => {
        const updatedAgeGroup = formData.age_group.includes(value)
            ? formData.age_group.filter((item) => item !== value)
            : [...formData.age_group, value];

        setFormData({ ...formData, age_group: updatedAgeGroup });
    };

    const handleViewOnlyClick = (value) => {
        value === "ja" ? setIsShow(true) : setIsShow(false);
        setFormData({ ...formData, training: value });
    };

    const handleSubmit = () => {
        // Store form data in context (mapping to AssessmentData structure)
        setAssessmentData({
            assestment_1a_1: formData.gender,
            assestment_1a_2: formData.age,
        });

        // Move to next step
        nextStep();

        // Store result data in context
        const resultItem = {
            DATETIME: new Date().toISOString(),
            section: "angabenZuIhrerPerson",
            data: {
                GENDER: formData?.gender,
                AGE: formData?.age,
                DEGREE: formData?.placeOfDegree,
                INTEREST: formData?.interest.join(", "),
                INTEREST2: formData?.interest2.join(", "),
                "AGE GROUP": formData?.age_group.join(", "),
                TRAINING: formData?.training,
            },
        };

        addResultData(resultItem);

        setFormData({
            gender: "",
            age: "",
            placeOfDegree: "",
            interest: [],
            interest2: [],
            age_group: [],
            training: "",
        });
    };

    useEffect(() => {
        if (formData.training == "nein") {
            setFormData({ ...formData, interest2: [] });
        }
    }, [formData.training]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeStep]);

    return (
        <>
            <ProgressBarHeader percentage={25} />

            <div className="m-auto max-w-[1140px]">
                <div className="mx-auto !mt-[10px] mb-[40px] px-[12px] md:!mt-[64px] md:px-0">
                    <h2 className="mt-[30px] px-[16px] text-left text-lg font-bold text-[#282828] md:mt-0 md:px-0 md:text-center">
                        Angaben zu Ihrer Person
                    </h2>

                    <div className="m-auto rounded-[8px] md:!mt-[24px] md:w-[90%] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <div className="mb-[12px] border-b-[1px] border-b-[#D9D9D9] p-[12px_12px_24px_12px] pb-[16px] md:p-[24px]">
                            <h6 className="text-base font-normal text-[#646464]">Welches Geschlecht haben Sie?</h6>
                            <div className="mt-[24px] grid gap-[20px] md:grid-cols-2 xl:grid-cols-3">
                                <SelectionButton
                                    text="männlich"
                                    isSelected={formData.gender === "männlich"}
                                    onClick={() => handleGenderClick("männlich")}
                                />
                                <SelectionButton
                                    text="weiblich"
                                    isSelected={formData.gender === "weiblich"}
                                    onClick={() => handleGenderClick("weiblich")}
                                />
                                <SelectionButton
                                    text="divers"
                                    isSelected={formData.gender === "divers"}
                                    onClick={() => handleGenderClick("divers")}
                                />
                            </div>
                        </div>

                        <div className="border-b border-b-[#D9D9D9] p-[12px_12px_24px_12px] md:p-[24px]">
                            <h6 className="text-base font-normal leading-[24px] text-[#646464]">Wie alt sind Sie?</h6>
                            <div className="mt-[24px] grid grid-cols-1 items-center gap-[20px] md:grid-cols-2 xl:grid-cols-3">
                                <input
                                    type="text"
                                    className="w-full cursor-pointer rounded-[3px] border-[1px] border-[#D9D9D9] p-[0.4em_0.5em] text-center text-lg font-semibold text-[#282828] focus:border-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] md:p-[16px_0px_16px_16px]"
                                    onChange={handleAgeChange}
                                />
                                <label
                                    htmlFor="inputEmail3"
                                    className="hidden pl-[20px] text-base font-semibold text-[#282828] md:block"
                                >
                                    Jahre
                                </label>
                            </div>
                        </div>

                        <div className="mt-[18px] border-b border-b-[#D9D9D9] p-[12px_12px_24px_12px] md:mt-0 md:p-[24px]">
                            <h6 className="text-base font-normal text-[#646464]">
                                Wo machen Sie Ihren Masterabschluss in Psychologie/ Psychologie und Psychotherapie?
                            </h6>
                            <div className="mt-[24px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 xl:grid-cols-3">
                                <SelectionButton
                                    text="Universität"
                                    isSelected={formData.placeOfDegree === "Universität"}
                                    onClick={() => handlePlaceOfDegreeClick("Universität")}
                                />
                                <SelectionButton
                                    text="Fachhochschule"
                                    isSelected={formData.placeOfDegree === "Fachhochschule"}
                                    onClick={() => handlePlaceOfDegreeClick("Fachhochschule")}
                                />
                                <SelectionButton
                                    text="Sonstiges"
                                    isSelected={formData.placeOfDegree === "Sonstiges"}
                                    onClick={() => handlePlaceOfDegreeClick("Sonstiges")}
                                />
                            </div>
                        </div>

                        <div className="mt-[18px] border-b border-b-[#D9D9D9] p-[12px_12px_24px_12px] md:mt-0 md:p-[24px]">
                            <h6 className="text-base font-normal text-[#646464]">
                                An welchen Verfahren und Methoden haben Sie Interesse?
                            </h6>
                            <div className="mt-[24px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 xl:grid-cols-3">
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.interest.indexOf("Systemische Therapie") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleInterestClick("Systemische Therapie")}
                                >
                                    Systemische Therapie
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.interest.indexOf("Verhaltenstherapie") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleInterestClick("Verhaltenstherapie")}
                                >
                                    Verhaltenstherapie
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.interest.indexOf("Tiefenpsychologisch fundierte Therapie") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleInterestClick("Tiefenpsychologisch fundierte Therapie")}
                                >
                                    Gesprächspsychotherapie
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.interest.indexOf("Psychoanalytische Psychotherapie") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleInterestClick("Psychoanalytische Psychotherapie")}
                                >
                                    Tiefenpsychologisch fundierte Therapie
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.interest.indexOf("Gesprächspsychotherapie") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleInterestClick("Gesprächspsychotherapie")}
                                >
                                    Psychoanalytische Psychotherapie
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.interest.indexOf("Neuropsychologische Therapie") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleInterestClick("Neuropsychologische Therapie")}
                                >
                                    Neuropsychologische Therapie
                                </button>
                            </div>
                        </div>
                        <div className="mt-[18px] border-b-[1px] border-b-[#D9D9D9] p-[12px_12px_24px_12px] md:mt-0 md:p-[24px]">
                            <p className="text-base font-normal text-[#646464]">
                                Für welchen Altersbereich interessieren Sie sich?
                            </p>
                            <div className="mt-[24px] grid grid-cols-1 items-center gap-[20px] sm:grid-cols-2 xl:grid-cols-3">
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.age_group.indexOf("Erwachsene") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleage_groupClick("Erwachsene")}
                                >
                                    Erwachsene
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.age_group.indexOf("Kinder- und Jugendliche") >= 0
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleage_groupClick("Kinder- und Jugendliche")}
                                >
                                    Kinder- und Jugendliche
                                </button>
                            </div>
                        </div>

                        <div className="border-b-0 border-b-[#D9D9D9] p-[12px_12px_24px_12px] md:border-b-[1px] md:p-[24px]">
                            <p className="text-base font-normal text-[#646464]">
                                Sind Sie bereits in psychotherapeutischer Aus- oder Weiterbildung?
                            </p>
                            <div className="mt-[24px] grid grid-cols-1 items-center gap-[20px] sm:grid-cols-2 xl:grid-cols-3">
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.training == "ja"
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleViewOnlyClick("ja")}
                                >
                                    ja
                                </button>
                                <button
                                    className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                        formData.training == "nein"
                                            ? "bg-[#FFF1DD]"
                                            : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                    }`}
                                    onClick={() => handleViewOnlyClick("nein")}
                                >
                                    nein
                                </button>
                            </div>
                        </div>

                        {isShow && (
                            <div className="border-b border-b-[#D9D9D9] p-[12px_12px_24px_12px] md:p-[24px]">
                                <h6 className="text-base font-normal text-[#646464]">
                                    An welchen Verfahren und Methoden haben Sie Interesse?
                                </h6>
                                <div className="mt-[24px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 xl:grid-cols-3">
                                    <button
                                        className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                            formData.interest2.indexOf("Systemische Therapie") >= 0
                                                ? "bg-[#FFF1DD]"
                                                : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                        }`}
                                        onClick={() => handleInterest2Click("Systemische Therapie")}
                                    >
                                        Systemische Therapie
                                    </button>
                                    <button
                                        className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                            formData.interest2.indexOf("Verhaltenstherapie") >= 0
                                                ? "bg-[#FFF1DD]"
                                                : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                        }`}
                                        onClick={() => handleInterest2Click("Verhaltenstherapie")}
                                    >
                                        Verhaltenstherapie
                                    </button>
                                    <button
                                        className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                            formData.interest2.indexOf("Tiefenpsychologisch fundierte Therapie") >= 0
                                                ? "bg-[#FFF1DD]"
                                                : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                        }`}
                                        onClick={() => handleInterest2Click("Tiefenpsychologisch fundierte Therapie")}
                                    >
                                        Gesprächspsychotherapie
                                    </button>
                                    <button
                                        className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                            formData.interest2.indexOf("Psychoanalytische Psychotherapie") >= 0
                                                ? "bg-[#FFF1DD]"
                                                : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                        }`}
                                        onClick={() => handleInterest2Click("Psychoanalytische Psychotherapie")}
                                    >
                                        Tiefenpsychologisch fundierte Therapie
                                    </button>
                                    <button
                                        className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                            formData.interest2.indexOf("Gesprächspsychotherapie") >= 0
                                                ? "bg-[#FFF1DD]"
                                                : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                        }`}
                                        onClick={() => handleInterest2Click("Gesprächspsychotherapie")}
                                    >
                                        Psychoanalytische Psychotherapie
                                    </button>
                                    <button
                                        className={`w-full rounded-[8px] border-[1px] border-[#D9D9D9] p-[16px_0px_16px_16px] text-left text-base font-semibold text-[#282828] focus:outline-none focus:ring-0 active:bg-[#F5F5F5] ${
                                            formData.interest2.indexOf("Neuropsychologische Therapie") >= 0
                                                ? "bg-[#FFF1DD]"
                                                : "hover:border-[#282828] hover:bg-[#F5F5F5]"
                                        }`}
                                        onClick={() => handleInterest2Click("Neuropsychologische Therapie")}
                                    >
                                        Neuropsychologische Therapie
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="flex items-center justify-end p-[12px_12px_24px_12px] md:p-[24px]">
                            <BFortfahren isValidData={isValidData} onClick={handleSubmit} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PersonalInfoForm;
