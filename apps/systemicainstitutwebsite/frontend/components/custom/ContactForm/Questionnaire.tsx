"use client";

import Heading from "@components/custom/Heading";
import { QuestionnaireQuestionType, RatingScaleType } from "@interfaces/index";

const Questionnaire = ({
    questions,
    ratingScales,
}: {
    questions: QuestionnaireQuestionType[];
    ratingScales: RatingScaleType[];
}) => {
    return (
        <div className="z-10 mt-4 lg:w-[200%]">
            <div className="flex w-full items-center">
                <Heading
                    text={"Bitte bewerten Sie die folgenden Aussagen"}
                    size="text-lg md:text-xl lg:text-2xl lg:w-1/2"
                />

                <div className="-mb-5 hidden w-1/2 grid-cols-5 items-start justify-between gap-2 font-semibold text-[#4b4f58] lg:grid">
                    {ratingScales.map((scale, index) => (
                        <span key={index} className="px-3 text-center">
                            {scale.text}
                        </span>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1">
                {questions.map((question, index) => (
                    <div
                        key={index}
                        className="flex flex-col gap-2 border-y border-[#d0e9e9] pb-0 odd:bg-[#eff8f8] lg:flex-row lg:gap-4"
                    >
                        <p className="p-2 leading-7 text-[#4b4f58] lg:w-1/2 lg:text-[1.05rem]">{question.text}</p>

                        <div className="flex flex-col lg:w-1/2 lg:flex-row lg:gap-2">
                            {ratingScales.map((scale) => (
                                <div
                                    onClick={(e) => {
                                        const childInput = e.currentTarget.firstElementChild as HTMLInputElement;

                                        if (childInput) {
                                            childInput.click();
                                            childInput.focus();
                                        }
                                    }}
                                    key={scale.value}
                                    className="flex gap-2 border-b p-5 font-semibold text-[#1e9091] first:border-t last:border-b-0 hover:bg-[#e9f4fb] has-[input:focus]:bg-[#dfefff] lg:w-full lg:items-center lg:border-0 lg:first:border-t-0"
                                >
                                    <input
                                        type="radio"
                                        name={`question-${index}`}
                                        value={scale.value}
                                        className="text-red-600 outline-none lg:mx-auto"
                                        onChange={(e) => {
                                            questions[index].responseVal = parseInt(e.target.value);
                                            questions[index].reponseText = scale.text;
                                        }}
                                    />
                                    <label className="lg:hidden">{scale.text}</label>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Questionnaire;
