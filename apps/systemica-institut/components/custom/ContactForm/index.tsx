"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

import Heading from "@components/custom/Heading";
import CustomInput from "@components/custom/CustomInput";
import { FormInputGroupType, QuestionnaireQuestionType, RatingScaleType } from "@interfaces/index";
import UploadFileInput from "./UploadFileInput";
import Questionnaire from "./Questionnaire";
import Captcha from "./Captcha";
import { usePathname } from "next/navigation";
import { submissionEmailMap } from "@utils/lib";

type ContactFormProps = {
    bgColor?: string;
    inputs: FormInputGroupType[];
    btnText: string;
    questionnaire?: {
        questions: QuestionnaireQuestionType[];
        ratingScales: RatingScaleType[];
    };
    upload?: boolean;
    submissionEmail?: string;
};

const emailURLSubjectMapper: { [key: string]: string } = {
    kontakt: "Institut Kontaktanfrage",
    institutsbeschreibung: "Institut Kontaktanfrage",
    seminarraum: "Institut Seminarraumanfrage",
    "psychologische-psychotherapie": "Institut Bewerbung Psychologische Psychotherapie",
    "kinder-und-jugendlichenpsychotherapie": "Institut Bewerbung Kinder- und Jugendlichenpsychotherapie",
    bewerbung: "Institut Bewerbung Psychologische Psychotherapie",
    team: "Institut Teamanfrage",
    kooperationspartner: "Institut Kooperationsanfrage",
    karriere: "Institut Bewerbung Mitarbeiter",
    "fachpsychotherapeutische-weiterbildung": "Institut Bewerbung Fachpsychotherapie",
    "fachpsychotherapie-fuer-erwachsene": "Institut Bewerbung Fachpsychotherapie",
    "fachpsychotherapie-fuer-kinder-und-jugendliche": "Institut Bewerbung Fachpsychotherapie",
    "bewerbung-fachpsychotherapeutin": "Institut Bewerbung Fachpsychotherapie",
    "fachpsychotherapie-fuer-neuropsychologie": "Institut Bewerbung Neuropsychologie",
    "kooperation-bei-externer-weiterbildungsstaette": "Institut Kooperation Weiterbildungsstätt",
    default: "Kontaktanfrage",
};

const ContactForm = ({
    bgColor = "bg-[#f8f9fa]",
    inputs,
    btnText,
    questionnaire,
    upload,
    submissionEmail = submissionEmailMap.default,
}: ContactFormProps) => {
    const [formIsReady, setFormIsReady] = useState(false);
    const [formInputs, setFormInputs] = useState(inputs);
    const [captchaError, setCaptchaError] = useState(false);
    const [userCaptchaInput, setUserCaptchaInput] = useState("");
    const [hasAgreedtoAGB, setHasAgreedtoAGB] = useState(false);
    const [files, setFiles] = useState<File[]>([]);

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Get the current pathname and split it to get the first part
    const pathname = usePathname().split("/")[1];

    const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // must be 6-15 characters long and can contain digits, spaces, dashes, plus signs, and parentheses
    // e.g. +49 123 4567890, 0123-4567890, (0123) 4567890
    const isValidPhone = (phone: string) => {
        return /^[\d\s\-+()]{6,15}$/.test(phone);
    };

    const isInputValid = (input: any) => {
        if (!input.required && (input.value === undefined || input.value === null || input.value === "")) return true;
        if (input.required && (input.value === undefined || input.value === null || input.value === "" || (Array.isArray(input.value) && input.value.length === 0))) return false;

        if (input.type === "email" && typeof input.value === "string" && !isValidEmail(input.value)) return false;
        if (input.type === "number" && typeof input.value === "string" && !isValidPhone(input.value)) return false;

        return true;
    };

    const formChangeHandler = (e: React.ChangeEvent<HTMLInputElement>, grpIndex: number, inputIndex: number) => {
        const newInputs = [...formInputs];
        newInputs[grpIndex].fields[inputIndex].value = e.target.value;
        setFormInputs(newInputs as any);
    };

    const multipleSelectChangeHandler = (
        e: React.ChangeEvent<{ value: any }>,
        grpIndex: number,
        inputIndex: number
    ) => {
        const value = e.target.value;
        const newInputs = [...formInputs];
        newInputs[grpIndex].fields[inputIndex].value = typeof value === "string" ? value?.split(",") : value;
        setFormInputs(newInputs as any);
    };

    const formSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormIsReady(true);

        if (isSubmitting) return;

        if (formInputs.some((group) => group.fields.some((input) => input.required && (input.value === undefined || input.value === null || input.value === "" || (Array.isArray(input.value) && input.value.length === 0))))) return;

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
                    response: typeof input.value === "string" ? input.value : (input.value as string[])?.join(", "),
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
        };

        // select all form data including uploads
        const formData = new FormData(e.currentTarget);

        // add formatted responses to form data
        formData.append("customData", JSON.stringify(userFormAnswers));

        // add email subject based on the current pathname
        formData.append("subject", JSON.stringify(emailURLSubjectMapper[pathname] || emailURLSubjectMapper.default));

        // first remove the file from the form data if it exists - was causing issues with attachments dropped (not selected)
        formData.delete("file-upload");

        // explicitly append dropped files to form data
        files.forEach((file) => {
            formData.append("file-upload", file);
        });

        formData.append("submission-email", submissionEmail);

        try {
            setIsSubmitting(true);
            await axios.post("/api/forms", formData);
            toast.success("Ihre Nachricht wurde erfolgreich gesendet!");
            clearForm();
        } catch (error) {
            toast.error("Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.");
            console.log({ error });
        }

        setIsSubmitting(false);
    };

    const clearForm = () => {
        setFormIsReady(false);
        // map over formInputs and set value to empty string
        setFormInputs(
            formInputs.map((group) => ({
                ...group,
                fields: group.fields.map((input) => ({
                    ...input,
                    value: "",
                })),
            }))
        );

        setHasAgreedtoAGB(false);
        setUserCaptchaInput("");
        setFiles([]);
    };

    return (
        <section className={`p-4 pb-10 ${bgColor}`}>
            <div className="mx-auto md:mx-0 md:max-w-2xl">
                <form onSubmit={formSubmitHandler} className="mb-10 grid gap-6 md:gap-1">
                    {formInputs.map((group, grpIndex) => (
                        <div key={grpIndex}>
                            {group.badge ? (
                                <span className="flex items-center gap-2">
                                    <Heading text={group.title} size="text-xl pt-0" mdSize="md:text-xl md:pt-0" />
                                    <span className="-mt-5 rounded-md bg-[#219293] p-1 text-sm text-[#fff] sm:mt-5">
                                        {group.badge}
                                    </span>
                                </span>
                            ) : (
                                <Heading text={group.title} size="text-xl pt-0 md:pt-4 lg:pt-4" mdSize="md:text-xl" />
                            )}

                            <div
                                className={`${group.classNames} ${
                                    group.fields.length < 3 &&
                                    !group.fields.some((grp) => grp.type === "textarea") &&
                                    "md:-mt-10"
                                }`}
                            >
                                {group.fields.map((input, inputIndex) => (
                                    <CustomInput
                                        key={inputIndex}
                                        input={input}
                                        isError={!!(formIsReady && !isInputValid(input))}
                                        onChange={(e) => {
                                            input.type === "select"
                                                ? multipleSelectChangeHandler(e, grpIndex, inputIndex)
                                                : formChangeHandler(e, grpIndex, inputIndex);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}

                    {questionnaire && (
                        <Questionnaire questions={questionnaire.questions} ratingScales={questionnaire.ratingScales} />
                    )}

                    {upload && <UploadFileInput files={files} setFiles={setFiles} />}

                    <Captcha
                        formIsReady={formIsReady}
                        userCaptchaInput={userCaptchaInput}
                        setUserCaptchaInput={setUserCaptchaInput}
                        setCaptchError={setCaptchaError}
                        hasAgreedtoAGB={hasAgreedtoAGB}
                        setHasAgreedtoAGB={setHasAgreedtoAGB}
                    />

                    <button
                        type="submit"
                        className={`005859 mt-4 w-fit rounded-full bg-[#005859] px-8 py-3 font-semibold text-[#fff] md:mt-10 ${
                            isSubmitting && "cursor-not-allowed bg-gray-400"
                        }`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Senden..." : btnText}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
