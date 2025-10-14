"use client";

import { useState } from "react";
import { Checkbox, FormControlLabel, FormGroup, checkboxClasses } from "@mui/material";
import { useForm } from "react-hook-form";
import { PButtonSubmit } from "@components/button/button";
import CustomNotification from "@components/notificationBanner";
import TextField from "@ui-mui/textField";
import Select from "@ui-mui/select";
import { contactsService } from "@services/contactService";

const ContactForm = () => {
    const [selectedAnrede, setSelectedAnrede] = useState("");
    const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [checkBox, setCheckBox] = useState(false);
    const [show, setShow] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        trigger,
        clearErrors,
        formState: { errors },
    } = useForm();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFileName(file.name);
            setSelectedFile(file);
        } else {
            setSelectedFileName(null);
            setSelectedFile(null);
        }
    };

    const onSubmit = async (data: any) => {
        // Trigger validation for all fields
        const isValid = await trigger();
        if (!isValid) {
            return;
        }

        const formDataToSend = new FormData();
        formDataToSend.append("salutation", selectedAnrede);
        formDataToSend.append("title", data.title);
        formDataToSend.append("firstName", data.firstName);
        formDataToSend.append("lastName", data.lastName);
        formDataToSend.append("email", data.email);
        formDataToSend.append("message", data.message);
        if (selectedFile) {
            formDataToSend.append("attachment", selectedFile);
        }

        try {
            await contactsService.submit(formDataToSend);
            setCheckBox(false);
            reset();
            setSelectedAnrede("");
            setSelectedFileName(null);
            setSelectedFile(null);
            setShow(true);
            setTimeout(() => {
                setShow(false);
            }, 5000);
        } catch (error) {
            setShow(false);
            console.error("Error submitting Kontakt form:", error);
        }
    };

    // Options for salutation select
    const salutationOptions = [
        { value: "Herr", label: "männlich" },
        { value: "Frau", label: "weiblich" },
        { value: " ", label: "divers" },
    ];

    // Base styling for all form fields
    const baseSx = {
        "& .MuiInputLabel-root": {
            fontSize: "16px",
            fontWeight: "400",
            fontFamily: "Assistant, sans-serif",
        },
        "& .MuiOutlinedInput-root": {
            "& fieldset": {
                borderWidth: "1px",
            },
            "&:hover fieldset": {
                borderColor: "#646464",
                borderWidth: "1px",
            },
            "&.Mui-focused fieldset": {
                borderColor: "#646464",
                borderWidth: "1px",
            },
            "& input": {
                color: "#646464",
                outline: "none",
            },
            "& textarea": {
                color: "#646464",
                outline: "none",
            },
        },
        // Select component styling
        "& .MuiSelect-select": {
            color: "#646464",
            outline: "none",
        },
        // File input styling
        "& .MuiInputBase-input": {
            color: "#646464",
            outline: "none",
        },
    };

    // Custom error styling for red borders and messages
    const errorSx = {
        "& .MuiOutlinedInput-root": {
            "& fieldset": {
                borderColor: "#d32f2f !important",
                borderWidth: "1px",
            },
            "&:hover fieldset": {
                borderColor: "#d32f2f !important",
                borderWidth: "1px",
            },
            "&.Mui-focused fieldset": {
                borderColor: "#d32f2f !important",
                borderWidth: "1px",
            },
        },
        "& .MuiInputLabel-root": {
            fontSize: "16px",
            fontWeight: "400",
            fontFamily: "Assistant, sans-serif",
        },
        "& .MuiInputLabel-root.Mui-focused": {
            color: "#d32f2f !important",
            fontSize: "16px",
            fontWeight: "400",
            fontFamily: "Assistant, sans-serif",
        },
        "& .MuiInputLabel-root.Mui-error": {
            color: "#d32f2f !important",
            fontSize: "16px",
            fontWeight: "400",
            fontFamily: "Assistant, sans-serif",
        },
        "& .MuiFormHelperText-root.Mui-error": {
            color: "#ea3b4a !important",
            fontSize: "14px",
            marginTop: "4px",
            marginLeft: "0px",
            fontWeight: "400",
            fontFamily: "Assistant, sans-serif",
        },
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="m-auto !mb-[60px] !mt-[40px] max-w-[1440px] md:!mb-[120px] md:!mt-[80px]">
                <div className="m-auto mb-[50px] mt-[50px] w-auto !px-[16px] md:mb-[120px] md:mt-[80px] md:!px-[10%] lg:max-w-[422px] lg:!px-0">
                    <div className={`flex flex-col gap-[6px] md:flex-row md:gap-[12px] ${show ? "mt-4" : "mt-0"}`}>
                        <div className="w-full">
                            <Select
                                label="Anrede*"
                                options={salutationOptions}
                                value={selectedAnrede}
                                required={true}
                                errorObject={errors?.salutation as any}
                                focusColor="#646464"
                                sx={errors?.salutation ? errorSx : baseSx}
                                {...register("salutation", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => {
                                        if (!value || value.trim() === "") {
                                            return "Dieses Feld ist ein Pflichtfeld";
                                        }
                                        return true;
                                    },
                                })}
                                onChange={(value) => {
                                    const stringValue = value as string;
                                    setSelectedAnrede(stringValue);
                                    setValue("salutation", stringValue, {
                                        shouldValidate: true,
                                    });
                                    // Clear error if value is selected
                                    if (stringValue && stringValue.trim() !== "") {
                                        clearErrors("salutation");
                                    }
                                    // Trigger revalidation
                                    trigger("salutation");
                                }}
                            />
                        </div>
                        <div className="w-full">
                            <TextField
                                label="Titel"
                                type="text"
                                focusColor="#646464"
                                sx={baseSx}
                                {...register("title")}
                            />
                        </div>
                    </div>
                    <div className="mt-[6px] flex flex-col gap-[6px] md:mt-[12px] md:flex-row md:gap-[12px]">
                        <div className="w-full">
                            <TextField
                                label="Vorname*"
                                type="text"
                                focusColor="#646464"
                                errorObject={errors?.firstName as any}
                                sx={errors?.firstName ? errorSx : baseSx}
                                {...register("firstName", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                })}
                            />
                        </div>
                        <div className="w-full">
                            <TextField
                                label="Nachname*"
                                type="text"
                                focusColor="#646464"
                                errorObject={errors?.lastName as any}
                                error={errors?.lastName?.message ? true : false}
                                sx={errors?.lastName ? errorSx : baseSx}
                                {...register("lastName", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                })}
                            />
                        </div>
                    </div>
                    <div className="mt-[6px] flex gap-[6px] md:mt-[12px] md:gap-[12px]">
                        <div className="w-full">
                            <TextField
                                label="Email*"
                                type="email"
                                focusColor="#646464"
                                errorObject={errors?.email as any}
                                sx={errors?.email ? errorSx : baseSx}
                                {...register("email", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                                        message: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
                                    },
                                })}
                            />
                        </div>
                    </div>
                    <div className="mt-[6px] flex gap-[6px] md:mt-[12px] md:gap-[12px]">
                        <div className="w-full">
                            <TextField
                                label="Ihr Anliegen*"
                                multiline
                                minRows={5}
                                maxRows={10}
                                focusColor="#646464"
                                errorObject={errors?.message as any}
                                sx={errors?.message ? errorSx : baseSx}
                                {...register("message", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                })}
                            />
                        </div>
                    </div>
                    <div className="mt-[6px] flex gap-[6px] md:mt-[12px] md:gap-[12px]">
                        <div className="w-full">
                            <input
                                type="file"
                                id="fileInput"
                                style={{ display: "none" }}
                                onChange={handleFileChange}
                                accept=".pdf,.doc,.jpg,.jpeg,.png,.svg"
                            />
                            <label htmlFor="fileInput" className="w-full" style={{ cursor: "pointer" }}>
                                <TextField
                                    type="text"
                                    id="fileUpload"
                                    label="Anlage"
                                    InputLabelProps={{
                                        shrink: selectedFileName ? true : false,
                                    }}
                                    inputProps={{ className: "text-base", readOnly: true }}
                                    sx={{
                                        ...baseSx,
                                        input: {
                                            height: "unset",
                                            color: "transparent",
                                            width: 0,
                                        },
                                        "& .MuiInputAdornment-filled": {
                                            width: "100%",
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <div className="flex w-full items-center justify-between">
                                                <p className={`interFonts text-base font-normal text-[#646464]`}>
                                                    {selectedFileName}
                                                </p>
                                                <svg
                                                    width="22"
                                                    height="22"
                                                    viewBox="0 0 28 28"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M17.4994 8.74951L8.38756 18.0126C8.05937 18.3408 7.875 18.7859 7.875 19.25C7.875 19.7142 8.05937 20.1593 8.38756 20.4875C8.71575 20.8157 9.16087 21 9.625 21C10.0891 21 10.5342 20.8157 10.8624 20.4875L21.7242 9.47439C22.0492 9.14938 22.307 8.76354 22.4829 8.3389C22.6588 7.91426 22.7494 7.45914 22.7494 6.99951C22.7494 6.53988 22.6588 6.08476 22.4829 5.66012C22.307 5.23548 22.0492 4.84964 21.7242 4.52464C21.3992 4.19963 21.0134 3.94182 20.5888 3.76593C20.1641 3.59004 19.709 3.49951 19.2494 3.49951C18.7897 3.49951 18.3346 3.59004 17.91 3.76593C17.4853 3.94182 17.0995 4.19963 16.7745 4.52464L5.91269 15.5377C4.92812 16.5223 4.375 17.8577 4.375 19.25C4.375 20.6424 4.92812 21.9778 5.91269 22.9624C6.89726 23.9469 8.23261 24.5 9.625 24.5C11.0174 24.5 12.3527 23.9469 13.3373 22.9624L22.3119 13.9995"
                                                        stroke={"#646464"}
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </div>
                                        ),
                                    }}
                                    {...register("attachment")}
                                    errorObject={errors?.attachment as any}
                                />
                            </label>
                        </div>
                    </div>
                    <div className="mt-[6px] flex gap-[6px] md:mt-[12px] md:gap-[12px]">
                        <div className="w-full">
                            <FormGroup>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            {...register("agree", {
                                                required: "Dieses Feld ist ein Pflichtfeld",
                                            })}
                                            checked={checkBox}
                                            onClick={() => {
                                                setValue("agree", !checkBox, {
                                                    shouldValidate: true,
                                                });
                                                setCheckBox(!checkBox);
                                            }}
                                            sx={{
                                                color: "#D6D8DC",
                                                [`&.${checkboxClasses.checked}`]: {
                                                    color: "#EA3B4A",
                                                },
                                            }}
                                        />
                                    }
                                    label={
                                        <span
                                            className="text-base font-normal text-[#282828]"
                                            style={{ fontFamily: "Assistant, sans-serif" }}
                                        >
                                            Ich akzeptiere die{" "}
                                            <a
                                                href="/datenschutz"
                                                className="text-[#EA3B4A]"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Datenschutzbestimmungen
                                            </a>
                                            .
                                        </span>
                                    }
                                />
                                {errors?.agree?.message && (
                                    <p
                                        className="validationErr mt-1 text-sm text-[#ea3b4a]"
                                        style={{ fontFamily: "Assistant, sans-serif", fontSize: "14px" }}
                                    >
                                        {errors?.agree?.message as string}
                                    </p>
                                )}
                            </FormGroup>
                        </div>
                    </div>

                    <div className="mt-[20px] text-center">
                        <PButtonSubmit
                            text="Absenden"
                            onClick={handleSubmit(onSubmit)}
                            classname="py-[8px] px-[16px] text-base font-normal w-full"
                            chvron={false}
                        />
                    </div>
                    {show && (
                        <div className="mt-4">
                            <CustomNotification
                                message={
                                    "Die Nachricht wurde übermittelt. Wir werden uns so schnell wie möglich melden."
                                }
                            />
                        </div>
                    )}
                </div>
            </div>
        </form>
    );
};
export default ContactForm;
