import { Metadata } from "next";
import React, { useEffect, useRef, useState } from "react";
import { useStepContext } from "@context/stepContext";
import { fromQuestions } from "../../functions/formQuestions";
import { formInitialValues } from "../../functions/formInitialValues";
import ProgressBarHeader from "@components/progressBar/header";
import QuestionnaireForm from "@components/questionnaireForm/questionnaireForm";
import { shuffle } from "../../utils/shuffle";

export const metadata: Metadata = {
    title: "Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
};

const HexacoQuestions151to200 = () => {
    const { formQuestionsOptions, personallyCheckTest3Questions } = fromQuestions();
    const { personallyCheckTest3InitialValues, personallyCheckTest3InitialScores } = formInitialValues();
    const { activeStep, nextStep, setAssessmentData, addResultData, resultData } = useStepContext();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formValues, setFormValues] = useState(personallyCheckTest3InitialValues);
    const [formScore, setFormScore] = useState(personallyCheckTest3InitialScores);
    const [shuffledQuestions, setShuffledQuestions] = useState([]);

    // Refs to keep track of question elements
    const questionRefs = useRef({});

    const handleRadioChange = (question, value, score) => {
        setFormValues((prevValues) => ({
            ...prevValues,
            [question]: value,
        }));
        setFormScore((prevValues) => ({
            ...prevValues,
            [question]: score,
        }));
    };

    const onSubmit = (event) => {
        event.preventDefault();
        setIsSubmitted(true);
        const isValid = !Object.values(formValues).some((value) => value.trim() === "");
        if (isValid) {
            // Store assessment data (convert objects to strings for compatibility)
            setAssessmentData({
                assestment_1a_1: JSON.stringify(formValues),
                assestment_1a_2: JSON.stringify(formScore),
            });

            // Move to next step
            nextStep();

            // Process and store result data
            const newData = Object.fromEntries(
                Object.entries(formValues).map(([key, value]) => {
                    const splitData = key.split("h151_200group");
                    return [`HEXACO ${parseInt(splitData[1]) + 150}`, value as string];
                })
            );

            const desiredIndex = resultData.findIndex((item) => item.section === "hexaco");
            if (desiredIndex !== -1) {
                const updatedData = {
                    ...resultData[desiredIndex].data,
                    ...newData,
                };

                const updatedObject = {
                    ...resultData[desiredIndex],
                    data: updatedData,
                };

                addResultData(updatedObject);
            }
        } else {
            // Scroll to the first invalid field
            const firstInvalidKey = Object.keys(formValues).find((key) => formValues[key].trim() === "");
            if (firstInvalidKey && questionRefs.current[firstInvalidKey]) {
                questionRefs.current[firstInvalidKey].scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
            }
        }
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeStep]);

    useEffect(() => {
        setShuffledQuestions(shuffle([...personallyCheckTest3Questions]));
    }, []);

    return (
        <>
            <ProgressBarHeader percentage={80} />

            <div className="m-auto max-w-[1140px]">
                <div className="m-auto !mt-[32px] pb-[100px] md:!mt-[64px]">
                    <h2 className="mb-[0.5em] break-words px-[26px] text-lg font-bold text-[#282828] md:px-0 md:text-center">
                        Persönlichkeitstest (gemäß HEXACO-Modell)
                    </h2>

                    <div className="m-auto !mt-[12px] rounded-[8px] px-[10px] md:!mt-[25px] md:w-[90%] md:px-0 md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <p className="max-w-[1300px] p-[0px_26px_0px_26px] text-base font-normal text-[#646464] md:p-[23px_24px_0px_24px]">
                            Die folgenden Items beeinhalten konsentierte Aussagen von erfahrenen Verteter:innen der
                            psychotherapeutischen Verfahren. Sie sollen Ihrer Orientierung für die Wahl des für Sie
                            passenden Psychotherapieverfahrens dienen. Sie erheben nicht den Anspruch das jeweilige
                            Verfahren in seiner Komplexität vollumfänglich zu erfassen und zu beschreiben. Bitte
                            beurteilen Sie für jedes Item einzeln, inwiefern Sie ihm zustimmen oder nicht zustimmen
                            würden.
                        </p>

                        <QuestionnaireForm
                            questions={shuffledQuestions}
                            questionsOptions={formQuestionsOptions}
                            questionTag="h151_200group"
                            isSubmitted={isSubmitted}
                            formValues={formValues}
                            onSubmit={onSubmit}
                            handleRadioChange={handleRadioChange}
                            questionRefs={questionRefs}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default HexacoQuestions151to200;
