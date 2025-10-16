import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useStepContext } from "@context/stepContext";
import ProgressBarHeader from "@components/progressBar/header";
import { SelectionButton } from "@components/button/button";

const CubeRotationTest = () => {
    const { activeStep, nextStep, setAssessmentData, setAssessmentScoreData, addResultData } = useStepContext();
    const [currentImageIndex, setCurrentImageIndex] = useState(1);
    const [submissionCounter, setSubmissionCounter] = useState(0);
    const [cubeAnswer, setCubeAnswer] = useState(1);
    const [questionsAns, setQuestionsAns] = useState<Record<string, { value: string; actualTime: Date; TIME: number }>>(
        {}
    );

    const totalQuestions = 18;

    // Function to get image paths based on current index
    const getImagePaths = (index: number) => {
        const imageMap = {
            1: { top: "/Assets/Images/cubes/ItemtestStamm_0b.png", bottom: "/Assets/Images/cubes/Itemtest_0b.png" },
            2: { top: "/Assets/Images/cubes/ItemtestStamm_0d.png", bottom: "/Assets/Images/cubes/Itemtest_0d.png" },
            3: { top: "/Assets/Images/cubes/ItemtestStamm_2.png", bottom: "/Assets/Images/cubes/Itemtest_2_R.png" },
            4: { top: "/Assets/Images/cubes/ItemtestStamm_5.png", bottom: "/Assets/Images/cubes/Itemtest_5_R.png" },
            5: { top: "/Assets/Images/cubes/ItemtestStamm_7.png", bottom: "/Assets/Images/cubes/Itemtest_7_R.png" },
            6: { top: "/Assets/Images/cubes/ItemtestStamm_18.png", bottom: "/Assets/Images/cubes/Itemtest_18.png" },
            7: { top: "/Assets/Images/cubes/ItemtestStamm_19.png", bottom: "/Assets/Images/cubes/Itemtest_19_R.png" },
            8: { top: "/Assets/Images/cubes/ItemtestStamm_20.png", bottom: "/Assets/Images/cubes/Itemtest_20.png" },
            9: { top: "/Assets/Images/cubes/ItemtestStamm_26.png", bottom: "/Assets/Images/cubes/Itemtest_26_R.png" },
            10: { top: "/Assets/Images/cubes/ItemtestStamm_29.png", bottom: "/Assets/Images/cubes/Itemtest_29.png" },
            11: { top: "/Assets/Images/cubes/ItemtestStamm_35.png", bottom: "/Assets/Images/cubes/Itemtest_35.png" },
            12: { top: "/Assets/Images/cubes/ItemtestStamm_37.png", bottom: "/Assets/Images/cubes/Itemtest_36.png" },
            13: { top: "/Assets/Images/cubes/ItemtestStamm_36.png", bottom: "/Assets/Images/cubes/Itemtest_37_R.png" },
            14: { top: "/Assets/Images/cubes/ItemtestStamm_38.png", bottom: "/Assets/Images/cubes/Itemtest_38.png" },
            15: { top: "/Assets/Images/cubes/ItemtestStamm_40.png", bottom: "/Assets/Images/cubes/Itemtest_40_R.png" },
            16: { top: "/Assets/Images/cubes/ItemtestStamm_40b.png", bottom: "/Assets/Images/cubes/Itemtest_40b.png" },
            17: { top: "/Assets/Images/cubes/ItemtestStamm_41.png", bottom: "/Assets/Images/cubes/Itemtest_41.png" },
            18: { top: "/Assets/Images/cubes/ItemtestStamm_42.png", bottom: "/Assets/Images/cubes/Itemtest_42_R.png" },
        };
        return imageMap[index as keyof typeof imageMap] || { top: "", bottom: "" };
    };

    const handleButtonClick = (value: string) => {
        let prevTime = new Date().toISOString();
        if (currentImageIndex > 1) {
            prevTime = questionsAns[`CAI_Q_${currentImageIndex - 1}`]?.actualTime as unknown as string;
        }

        const updateQuestions = {
            ...questionsAns,
            [`CAI_Q_${currentImageIndex}`]: {
                value,
                actualTime: new Date(),
                TIME: new Date().getTime() - new Date(prevTime).getTime(),
            },
        };
        setQuestionsAns(updateQuestions);

        if (currentImageIndex < totalQuestions) {
            setCurrentImageIndex((prevIndex) => prevIndex + 1);
            setSubmissionCounter((prevCounter) => prevCounter + 1);
            if (
                (currentImageIndex === 1 && value === "no") ||
                (currentImageIndex === 2 && value === "no") ||
                (currentImageIndex === 3 && value === "yes") ||
                (currentImageIndex === 4 && value === "yes") ||
                (currentImageIndex === 5 && value === "yes") ||
                (currentImageIndex === 6 && value === "no") ||
                (currentImageIndex === 7 && value === "yes") ||
                (currentImageIndex === 8 && value === "no") ||
                (currentImageIndex === 9 && value === "yes") ||
                (currentImageIndex === 10 && value === "no") ||
                (currentImageIndex === 11 && value === "no") ||
                (currentImageIndex === 12 && value === "yes") ||
                (currentImageIndex === 13 && value === "no") ||
                (currentImageIndex === 14 && value === "yes") ||
                (currentImageIndex === 15 && value === "no") ||
                (currentImageIndex === 16 && value === "yes") ||
                (currentImageIndex === 17 && value === "no") ||
                (currentImageIndex === 18 && value === "no")
            ) {
                setCubeAnswer((prevIndex) => prevIndex + 1);
            }
        } else {
            // Store assessment data
            setAssessmentData({
                assessment1a1: cubeAnswer.toString(),
                assessment1a2: "",
            });

            // Store assessment score data (this is what the scoreFunctions needs)
            setAssessmentScoreData({
                cubeAnswer: cubeAnswer,
            });

            // Move to next step
            nextStep();

            // Process and store result data
            const newData = Object.entries(updateQuestions).reduce(
                (acc, [key, value]) => {
                    const newKey = key.replace("CAI_Q_", "CAI ");
                    acc[newKey as keyof typeof acc] =
                        (value as any)?.value === "yes" ? "stimmt überein" : "stimmt nicht überein";
                    acc[`${newKey} TIME` as keyof typeof acc] = (value as any)?.TIME;
                    return acc;
                },
                {} as Record<string, string | number>
            );

            const resultItem = {
                DATETIME: new Date().toISOString(),
                section: "wot",
                data: newData,
            };

            addResultData(resultItem as any);
        }
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeStep]);

    return (
        <>
            <ProgressBarHeader percentage={40} />

            <div className="m-auto max-w-[1140px]">
                <div className="m-auto !mt-[32px] px-[12px] pb-[100px] md:!mt-[64px] md:px-0">
                    <div className="m-auto !mt-[12px] rounded-[8px] md:!mt-[24px] md:w-[90%] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <div className="border-b-[1px] border-b-[#D9D9D9] p-[16px] md:p-[24px] lg:p-[42px_0px_64px_24px]">
                            <p className="text-center text-base text-[#282828]">{currentImageIndex}/18</p>
                            <Image
                                width={523}
                                height={164}
                                src={getImagePaths(currentImageIndex).top}
                                alt="Grafik3"
                                className="m-auto w-[93%] md:w-[70%]"
                            />
                            <Image
                                width={224}
                                height={299}
                                src={getImagePaths(currentImageIndex).bottom}
                                alt="Grafik"
                                className="m-auto !mt-[40px] w-[40%] md:!mt-[83px] md:w-[30%]"
                            />
                        </div>

                        <div className="grid grid-cols-1 items-center justify-center gap-[14px] p-[24px] md:grid-cols-2 lg:p-[24px_191px]">
                            <SelectionButton
                                text="stimmt nicht überein"
                                isSelected={questionsAns[`CAI_Q_${currentImageIndex}`]?.value === "no"}
                                onClick={() => handleButtonClick("no")}
                            />
                            <SelectionButton
                                text="stimmt überein"
                                isSelected={questionsAns[`CAI_Q_${currentImageIndex}`]?.value === "yes"}
                                onClick={() => handleButtonClick("yes")}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CubeRotationTest;
