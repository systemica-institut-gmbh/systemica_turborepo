import { BFortfahren } from "@components/button/button";
import React from "react";

export interface Question {
    id: number;
    question: string;
}

interface QuestionOption {
    value: string;
    score: number;
    name: string;
}

interface QuestionnaireFormProps {
    onSubmit: (event: React.FormEvent) => void;
    questionsOptions: QuestionOption[];
    questions: Question[];
    questionTag: string;
    isSubmitted: boolean;
    formValues: Record<string, string>;
    handleRadioChange: (question: string, value: string, score: number) => void;
    questionRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
}

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({
    onSubmit,
    questionsOptions,
    questions,
    questionTag,
    isSubmitted,
    formValues,
    handleRadioChange,
    questionRefs,
}) => {
    return (
        <form className="needs-validation" noValidate onSubmit={onSubmit}>
            <div className="xs:border-b-0 mt-[5%] w-full border-b-[#D9D9D9] p-[0px_14px_24px_14px] md:mt-[10%] md:border-b-[1px] md:p-[23px_24px_24px_24px]">
                <table className="hidden w-full md:block">
                    <thead>
                        <tr>
                            <th className="w-[600px] lg:w-[500px]"></th>
                            <th className="mx-auto max-w-[90px] break-words px-[9px] text-center text-base font-semibold text-[#050505]">
                                stimme ich nicht zu
                            </th>
                            <th className="mx-auto max-w-[90px] break-words px-[9px] text-center text-base font-semibold text-[#050505]">
                                stimme ich eher nicht zu
                            </th>
                            <th className="mx-auto w-[90px] break-words px-[9px] text-center text-base font-semibold text-[#050505]">
                                neutral
                            </th>
                            <th className="mx-auto max-w-[90px] break-words px-[9px] text-center text-base font-semibold text-[#050505]">
                                stimme ich eher zu
                            </th>
                            <th className="mx-auto max-w-[90px] break-words px-[9px] text-center text-base font-semibold text-[#050505]">
                                stimme ich voll und ganz zu
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {questions.map((item) => {
                            const inputName = `${questionTag}${item?.id}`;
                            const isInvalid = isSubmitted && formValues[inputName]?.trim() === "";
                            return (
                                <tr
                                    key={item?.id}
                                    className={`${isInvalid ? "text-[red]" : "odd:bg-[#FAFAFA]"} border-b-[1px] border-t-[1px] border-b-[#D9D9D9] border-t-[#D9D9D9]`}
                                    ref={(el) => {
                                        questionRefs.current[`${questionTag}${item?.id}`] = el;
                                    }}
                                >
                                    <td className="p-[16px_0px_16px_8px] text-base font-normal">{item.question}</td>
                                    {questionsOptions.map((option, optionIndex) => (
                                        <td
                                            key={optionIndex}
                                            className={`custom-radio cursor-pointer hover:bg-[#fff1dd4d] ${formValues[inputName] === option.value ? "active bg-[#fff1dd4d]" : ""} ${isInvalid ? "radio-error" : ""}`}
                                        >
                                            <label
                                                htmlFor={`${questionTag}${item?.id + 1}${optionIndex + 1}`}
                                                className="toflabel w-full cursor-pointer rounded"
                                            >
                                                <input
                                                    id={`${questionTag}${item?.id + 1}${optionIndex + 1}`}
                                                    className="custom-radio form-check-input h-[20px] w-[20px] cursor-pointer"
                                                    type="radio"
                                                    name={inputName}
                                                    value={option.value}
                                                    onChange={() =>
                                                        handleRadioChange(inputName, option.value, option.score)
                                                    }
                                                    required
                                                    checked={formValues[inputName] === option.value}
                                                />
                                            </label>
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                <div className="md:hidden">
                    {questions.map((question, index) => {
                        const inputName = `${questionTag}${index + 1}`;
                        const isInvalid = isSubmitted && formValues[inputName]?.trim() === "";
                        return (
                            <div className="p-[2.4%_0]" key={index}>
                                <p
                                    className={`pb-[3%] pt-[2%] text-base font-light ${isInvalid ? "text-[red]" : "text-[#050505]"}`}
                                >
                                    {question.id}
                                </p>
                                <div className="grid grid-cols-5 gap-[7px] font-semibold">
                                    {questionsOptions.map((option, optionIndex) => (
                                        <button
                                            type="button"
                                            key={optionIndex}
                                            className={`leading-tight$ flex min-h-[50px] items-center justify-center rounded-[6px] border-[1px] border-[#d9d9d9] p-1 text-[10px] text-[#050505] ${formValues[inputName] == option.value ? "bg-[#fff1dd] focus:outline-none focus:ring-0" : ""}`}
                                            onClick={() => handleRadioChange(inputName, option.value, option.score)}
                                        >
                                            {option.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="flex items-center justify-end p-[24px_2%] md:p-[24px]">
                <BFortfahren isValidData={true} />
            </div>
        </form>
    );
};

export default QuestionnaireForm;
