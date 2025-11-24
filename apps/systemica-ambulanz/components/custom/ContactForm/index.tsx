"use client";

import { useState } from "react";
import { toast } from "react-toastify";

import Heading from "@/components/custom/Heading";
import CustomInput from "@/components/custom/CustomInput";
import { FormInputGroupType, QuestionnaireQuestionType, RatingScaleType } from "@/interfaces";
import Questionnaire from "./Questionnaire";
import Captcha from "./Captcha";
import { usePathname } from "next/navigation";
import { submissionEmailMap } from "@/utils/lib";

type ContactFormProps = {
    bgColor?: string;
    inputs: FormInputGroupType[];
    btnText: string;
    questionnaire?: {
        questions: QuestionnaireQuestionType[];
        ratingScales: RatingScaleType[];
    };
};

const emailURLSubjectMapper: { [key: string]: string } = {
    "kontaktaufnahme-fur-uberweiserinnen": "Ambulanz Kontaktanfrage",
    "psychotherapie-team": "Ambulanz Teamanfrage",
    "ihr-behandlungserfolg-ist-uns-wichtig": "Ambulanz Feedback",
    team: "Ambulanz Teamanfrage",
    default: "Ambulanz Kontaktanfrage",
};

const ContactForm = ({ bgColor = "bg-[#f8f9fa]", inputs, btnText, questionnaire }: ContactFormProps) => {
    const [formIsReady, setFormIsReady] = useState(false);
    const [formInputs, setFormInputs] = useState(inputs);
    const [captchaError, setCaptchaError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [userCaptchaInput, setUserCaptchaInput] = useState("");

    // Get the current pathname and split it to get the first part
    const pathname = usePathname().split("/")[1];

    const formChangeHandler = (e: React.ChangeEvent<HTMLInputElement>, grpIndex: number, inputIndex: number) => {
        const newInputs = [...formInputs];
        newInputs[grpIndex].fields[inputIndex].value = e.target.value;
        setFormInputs(newInputs as any);
    };

    const formSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormIsReady(true);

        if (isSubmitting) return;

        if (formInputs.some((group) => group.fields.some((input) => input.required && !input.value))) return;

        if (captchaError) return;

        let questionnaireResponses;

        if (questionnaire)
            questionnaireResponses = questionnaire.questions.map((question) => ({
                question: question.text,
                reponseVal: question.responseVal,
                reponseText: question.reponseText,
            }));

        // Send form data to backend
        const formTitlesAndResposes = formInputs.map((group) => {
            const responses = group.fields.map((input) => {
                return {
                    title: input.placeholder,
                    response: input.value,
                };
            });

            return {
                title: group.title.replace("*", ""),
                responses,
            };
        });

        const userFormAnswers = {
            questionGroups: formTitlesAndResposes,
            questionnaire: {
                title: "Bitte bewerten Sie die folgenden Aussagen",
                responses: questionnaireResponses,
            },
            subject: emailURLSubjectMapper[pathname] || emailURLSubjectMapper.default,
        };

        const formData = new FormData(e.currentTarget);
        formData.append("customData", JSON.stringify(userFormAnswers));
        formData.append("subject", JSON.stringify(userFormAnswers.subject));
        formData.append("submission-email", submissionEmailMap[pathname] || submissionEmailMap.default);

        try {
            setIsSubmitting(true);
            const response = await fetch("/api/forms", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Request failed");
            }

            toast.success("Ihre Nachricht wurde erfolgreich gesendet!");
            clearForm();
        } catch (error) {
            console.error(error);
            toast.error("Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const clearForm = () => {
        setFormIsReady(false);
        // Reset all input values
        setFormInputs(
            formInputs.map((group) => ({
                ...group,
                fields: group.fields.map((input) => ({
                    ...input,
                    value: "",
                })),
            }))
        );

        // Reset captcha input
        setUserCaptchaInput("");
    };

    return (
        <section className={`p-4 px-4 pb-10 ${bgColor}`}>
            <div className="mx-auto md:max-w-2xl">
                <form onSubmit={formSubmitHandler} className="mb-10 grid gap-6 md:gap-1">
                    {formInputs.map((group, grpIndex) => (
                        <div key={grpIndex}>
                            {group.badge ? (
                                <span className="flex items-center gap-2">
                                    <Heading text={group.title} size="text-xl pt-0 md:pt-0" mdSize="md:text-2xl" />
                                    <span className="-mt-5 rounded-md bg-[#219293] p-1 text-sm text-[#fff] sm:mt-5">
                                        {group.badge}
                                    </span>
                                </span>
                            ) : (
                                <Heading text={group.title} size="text-xl pt-0 md:pt-0" mdSize="md:text-2xl" />
                            )}

                            <div className={`${group.classNames}`}>
                                {group.fields.map((input, inputIndex) => (
                                    <CustomInput
                                        key={inputIndex}
                                        input={input}
                                        isError={!!(formIsReady && input.required && !input.value)}
                                        onChange={(e) => {
                                            formChangeHandler(e, grpIndex, inputIndex);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}

                    {questionnaire && (
                        <Questionnaire questions={questionnaire.questions} ratingScales={questionnaire.ratingScales} />
                    )}

                    <Captcha
                        formIsReady={formIsReady}
                        userCaptchaInput={userCaptchaInput}
                        setUserCaptchaInput={setUserCaptchaInput}
                        setCaptchError={setCaptchaError}
                    />

                    <button
                        type="submit"
                        className={`005859 mt-4 rounded-full bg-[#005859] px-8 py-3 font-semibold text-[#fff] md:mt-10 md:w-fit ${
                            isSubmitting && "cursor-not-allowed bg-gray-400"
                        }`}
                    >
                        {isSubmitting ? "Senden..." : btnText}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
