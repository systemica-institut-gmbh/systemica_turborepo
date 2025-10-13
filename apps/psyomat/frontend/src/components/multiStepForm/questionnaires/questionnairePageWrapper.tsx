import React, { useEffect, useRef, useState, useMemo } from "react";
import { useStepContext } from "@context/stepContext";
import ProgressBarHeader from "@components/progressBar/header";
import QuestionnaireForm, { Question } from "@components/questionnaireForm/questionnaireForm";
import { shuffle } from "@utils/shuffle";
import { fromQuestions } from "../../../utils/formQuestions";
import { formInitialValues } from "../../../utils/formInitialValues";

interface QuestionnairePageWrapperProps {
    title: string;
    description: string;
    percentage: number;
    questionTag: string;
    sectionName: string;
    questionsKey: string;
    initialValuesKey: string;
    initialScoresKey: string;
    dataPrefix?: string;
    onDataTransform?: (formValues: Record<string, string>) => Record<string, string>;
}

const QuestionnairePageWrapper: React.FC<QuestionnairePageWrapperProps> = ({
    title,
    description,
    percentage,
    questionTag,
    sectionName,
    questionsKey,
    initialValuesKey,
    initialScoresKey,
    dataPrefix = "",
    onDataTransform,
}) => {
    const { formQuestionsOptions } = fromQuestions();
    const { activeStep, nextStep, setAssessmentData, setAssessmentScoreData, addResultData } = useStepContext();

    // Dynamically get questions and initial values based on keys
    const questions = useMemo(
        () => fromQuestions()[questionsKey as keyof ReturnType<typeof fromQuestions>] || [],
        [questionsKey]
    );
    const initialValues = useMemo(
        () => formInitialValues()[initialValuesKey as keyof ReturnType<typeof formInitialValues>] || {},
        [initialValuesKey]
    );
    const initialScores = useMemo(
        () => formInitialValues()[initialScoresKey as keyof ReturnType<typeof formInitialValues>] || {},
        [initialScoresKey]
    );

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formValues, setFormValues] = useState(initialValues);
    const [formScore, setFormScore] = useState(initialScores);
    const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

    // Refs to keep track of question elements
    const questionRefs = useRef<Record<string, HTMLElement>>({});

    const handleRadioChange = (question: string, value: string, score: number) => {
        setFormValues((prevValues) => ({
            ...prevValues,
            [question]: value,
        }));
        setFormScore((prevValues) => ({
            ...prevValues,
            [question]: score,
        }));
    };

    const onSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setIsSubmitted(true);
        const isValid = !Object.values(formValues).some((value) => (value as string).trim() === "");

        if (isValid) {
            // Store assessment data (convert objects to strings for compatibility)
            setAssessmentData({
                assessment1a1: JSON.stringify(formValues),
                assessment1a2: JSON.stringify(formScore),
            });

            // Store assessment score data (this is what the scoreFunctions needs)
            setAssessmentScoreData(formScore);

            // Move to next step
            nextStep();

            // Process and store result data
            let newData: Record<string, string>;

            if (onDataTransform) {
                // Use custom transform function if provided
                newData = onDataTransform(formValues as Record<string, string>);
            } else {
                // Default transform based on questionTag
                newData = Object.fromEntries(
                    Object.entries(formValues).map(([key, value]) => {
                        const splitData = key.split(questionTag);
                        const prefix = dataPrefix || questionTag.toUpperCase().replace("GROUP", "");
                        return [`${prefix} ${splitData[1]}`, value as string];
                    })
                );
            }

            const resultItem = {
                DATETIME: new Date().toISOString(),
                section: sectionName,
                data: newData,
            };

            addResultData(resultItem);
        } else {
            // Scroll to the first invalid field
            const firstInvalidKey = Object.keys(formValues).find(
                (key) => formValues[key as keyof typeof formValues] === ("" as string)
            ) as string | undefined;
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
        if (questions.length > 0) {
            setShuffledQuestions(shuffle([...questions]));
        }
    }, [questions]);

    return (
        <>
            <ProgressBarHeader percentage={percentage} />

            <div className="m-auto max-w-[1140px]">
                <div className="m-auto !mt-[30px] pb-[100px] md:!mt-[64px]">
                    <h2 className="mb-[0.5em] break-words px-[26px] text-lg font-bold text-[#282828] md:px-0 md:text-center">
                        {title}
                    </h2>
                    <div className="m-auto !mt-[12px] rounded-[8px] px-[10px] md:!mt-[25px] md:w-[90%] md:px-0 md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <p className="max-w-[1300px] p-[0px_26px_0px_26px] text-base font-normal text-[#646464] md:p-[23px_24px_0px_24px]">
                            {description}
                        </p>

                        <QuestionnaireForm
                            questions={shuffledQuestions}
                            questionsOptions={formQuestionsOptions}
                            questionTag={questionTag}
                            isSubmitted={isSubmitted}
                            formValues={formValues as Record<string, string>}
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

export default QuestionnairePageWrapper;
