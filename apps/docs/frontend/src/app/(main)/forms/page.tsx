"use client";

import { Box, Button, Grid } from "@mui/material";
import { useState, useContext } from "react";
import Form from "@ui-mui/form";
import Steppers from "@ui-mui/stepper";
import Step1 from "@components/pages/forms/step1";
import Step2 from "@components/pages/forms/step2";
import Step3 from "@components/pages/forms/step3";
import { FormContext } from "@context/forms.context";
import { useLoading } from "@context/loading.context";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import { toast } from "react-hot-toast";
import {
    MealAllowanceData,
    ProcessedPracticalActivityData,
    ProcessedIndividualParticipationData,
    Step2Data,
    Step4Data,
    MergedStepData,
    ProcessedTravelFileData,
    PdfGenerationData,
    PdfGenerationRequest,
    PdfGenerationResponse,
    FormsPageData,
} from "@app-types/forms";
import { savePdfs, saveTravelExpensesPdfs, generatePdf, getFileExtension } from "@services/forms.service";
import Step4 from "@components/pages/forms/step4";

export default function FormPage() {
    const [activeStep, setActiveStep] = useState(1);
    const { setLoading } = useLoading();
    const { state, dispatch } = useContext(FormContext);
    const { reset, setError, clearErrors } = useForm();

    const generatePdfFn = async (stepAll: PdfGenerationRequest): Promise<void> => {
        try {
            const response: PdfGenerationResponse = await generatePdf(stepAll);

            if (response?.data?.status === 200) {
                const urlData = response?.data?.data;
                if (
                    stepAll.step1 === 1 ||
                    stepAll.step1 === 3 ||
                    stepAll.step1 === 6 ||
                    stepAll.step1 === 7 ||
                    stepAll.step1 === 8 ||
                    stepAll.step1 === 12 ||
                    stepAll.step1 === 14
                ) {
                    if (urlData?.encoded_file && urlData?.file_name) {
                        const link = document.createElement("a");
                        link.href = "data:application/pdf;base64," + urlData.encoded_file;
                        link.setAttribute("download", urlData.file_name);
                        link.setAttribute("target", "_blank");
                        document.body.appendChild(link);
                        link.click();
                        if (link.parentNode) {
                            link.parentNode.removeChild(link);
                        }
                    }
                }
                toast.success("Aktion erfolgreich ausgeführt.");
            } else {
                toast.error("etwas ist schief gelaufen");
            }
        } catch {
            toast.error("etwas ist schief gelaufen");
        }
        setLoading(false);
    };

    const handleFormSubmit = async (data: FormsPageData): Promise<void> => {
        if (activeStep === 2) {
            let mealAllowance: MealAllowanceData[] = [];

            if (state?.travelExpense?.mealAllowance && state.travelExpense.mealAllowance.length > 0) {
                mealAllowance = state.travelExpense.mealAllowance.map((item) => {
                    return {
                        mealDate: item?.mealDate || "",
                        breakfast: item?.breakfast || false,
                        dinner: item?.dinner || false,
                        lunch: item?.lunch || false,
                    };
                });
            }

            let practicalActivity: ProcessedPracticalActivityData[] = [];
            if (
                state?.completionCertificate?.practicalActivity &&
                state.completionCertificate.practicalActivity.length > 0
            ) {
                practicalActivity = state.completionCertificate.practicalActivity.map((item) => {
                    return {
                        cooperationPartnerPT: item?.cooperationPartnerPT || "",
                        scopePT: item?.scopePT || "",
                        startDatePT: item?.startDatePT ? dayjs(item?.startDatePT).format("DD.MM.YYYY") : null,
                        endDatePT: item?.endDatePT ? dayjs(item?.endDatePT).format("DD.MM.YYYY") : null,
                    };
                });
            }

            let practicalActivity2: ProcessedPracticalActivityData[] = [];
            if (
                state?.completionCertificate?.practicalActivity2 &&
                state.completionCertificate.practicalActivity2.length > 0
            ) {
                practicalActivity2 = state.completionCertificate.practicalActivity2.map((item) => {
                    return {
                        cooperationPartnerPT: item?.cooperationPartnerPT || "",
                        scopePT: item?.scopePT || "",
                        startDatePT: item?.startDatePT ? dayjs(item?.startDatePT).format("DD.MM.YYYY") : null,
                        endDatePT: item?.endDatePT ? dayjs(item?.endDatePT).format("DD.MM.YYYY") : null,
                    };
                });
            }

            let step2: Step2Data = {
                ...data,
                startDate: state?.controlledValues?.startDate
                    ? dayjs(state?.controlledValues?.startDate).format("DD.MM.YYYY")
                    : null,
                endDate: state?.controlledValues?.endDate
                    ? dayjs(state?.controlledValues?.endDate).format("DD.MM.YYYY")
                    : null,
                birthDate: state?.controlledValues?.birthDate
                    ? dayjs(state?.controlledValues?.birthDate).format("DD.MM.YYYY")
                    : null,
                start: state?.controlledValues?.start
                    ? dayjs(state?.controlledValues?.start).format("DD.MM.YYYY HH:mm")
                    : null,
                end: state?.controlledValues?.end
                    ? dayjs(state?.controlledValues?.end).format("DD.MM.YYYY HH:mm")
                    : null,
                mealAllowance: mealAllowance,
                practicalActivity: practicalActivity,
                practicalActivity2: practicalActivity2,
                submissionDate: state?.controlledValues?.submissionDate
                    ? dayjs(state?.controlledValues?.submissionDate).format("DD.MM.YYYY")
                    : null,
            };

            if (state?.step1 === 7) {
                if (state?.controlledValues?.iban?.length === 27) {
                    clearErrors("IBAN");
                } else {
                    setError("IBAN", {
                        type: "manual",
                        message: "Sollte eine gültige IBAN sein",
                    });
                    return;
                }

                if (!state?.uploadedAttachments || state.uploadedAttachments.length === 0) {
                    setError("files", {
                        type: "manual",
                        message: "Dieses Feld ist ein Pflichtfeld",
                    });
                    return;
                } else {
                    clearErrors("files");
                }
            }

            if (state?.step1 === 5) {
                let individualParticipation: ProcessedIndividualParticipationData[] = [];
                if (state?.individualParticipation) {
                    individualParticipation = state.individualParticipation.map((item) => ({
                        eventTitle: item?.eventTitle || "",
                        startDate: item?.startDate ? dayjs(item?.startDate).format("DD.MM.YYYY") : null,
                        endDate: item?.endDate ? dayjs(item?.endDate).format("DD.MM.YYYY") : null,
                        teachingUnits: item?.teachingUnits || "",
                        type: item?.type || null,
                        points: item?.points || "",
                        videoId: item?.videoId || "",
                        acknowledgeNumber: item?.acknowledgeNumber || "",
                        supervisor: item?.supervisor || "",
                    }));
                }

                step2 = {
                    salutation: data?.salutation,
                    title: data.title,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    streetAndHouseNumber: data.streetAndHouseNumber,
                    postalCode: data.postalCode,
                    city: data.city,
                    country: data.country,
                    birthDate: state?.controlledValues?.birthDate
                        ? dayjs(state?.controlledValues?.birthDate).format("DD.MM.YYYY")
                        : null,
                    birthPlace: data.birthPlace,
                    individualParticipation: individualParticipation,
                    submissionDate: state?.controlledValues?.submissionDate
                        ? dayjs(state?.controlledValues?.submissionDate).format("DD.MM.YYYY")
                        : null,
                };
            }

            if (state?.step1 === 8) {
                step2 = {
                    ...step2,
                    companyVehicle: state.travelExpense?.companyVehicle,
                    privateVehicle: state.travelExpense?.privateVehicle,
                    taxi: state.travelExpense?.taxi,
                    travelIncidentalCosts: state.travelExpense?.travelIncidentalCosts,
                    overnightCosts: state.travelExpense?.overnightCosts,
                };
            }

            if (state?.step1 === 14) {
                if (!state?.uploadedAttachments || state.uploadedAttachments.length === 0) {
                    setError("files", {
                        type: "manual",
                        message: "Dieses Feld ist ein Pflichtfeld",
                    });
                    return;
                } else {
                    clearErrors("files");
                }
            }

            dispatch({
                type: "STEP2",
                payload: { step2: step2 },
            });
            dispatch({ type: "STEPALL" });
        } else if (activeStep === 4) {
            const step4: Step4Data = {
                emailAddress: state?.controlledValues?.emailAddress,
            };
            dispatch({
                type: "STEP4",
                payload: { step4: step4 },
            });
            dispatch({ type: "STEPALL" });

            const mergeSteps: MergedStepData = {
                ...state?.step2,
                ...state?.step3,
                ...step4,
            };
            const step1 = { step1: state?.step1 };
            const stepAll: MergedStepData = { ...step1, ...mergeSteps };

            if (stepAll?.IBAN) {
                let formattedIban = stepAll.IBAN.replace(/\s/g, "");
                if (formattedIban.length > 22) {
                    formattedIban = formattedIban.slice(0, 22);
                    stepAll.IBAN = formattedIban.match(/.{1,4}/g)?.join(" ");
                }
            }

            if (state?.step1 === 7) {
                const formData = new FormData();
                state?.uploadedAttachments?.forEach((file: File, index: number) => {
                    formData.append("uploadedAttachments", file, `uploadedAttachments${index + 1}`);
                });

                try {
                    const pdfs = await savePdfs(formData);

                    if (pdfs?.status === 200) {
                        const filenames = pdfs?.data as unknown as string[];
                        generatePdfFn({ ...stepAll, filenames });
                    }
                } catch {
                    toast.error("etwas ist schief gelaufen");
                }
            } else if (state?.step1 === 14) {
                const formData = new FormData();
                state?.uploadedAttachments?.forEach((file: File, index: number) => {
                    formData.append("uploadedAttachments", file, `uploadedAttachments${index + 1}`);
                });

                try {
                    const pdfs = await savePdfs(formData);

                    if (pdfs?.status === 200) {
                        const filenames = pdfs?.data as unknown as string[];
                        generatePdfFn({ ...stepAll, filenames });
                    }
                } catch {
                    toast.error("etwas ist schief gelaufen");
                }
            } else if (state?.step1 === 8) {
                const timestamp = Date.now();
                let companyVehicle: ProcessedTravelFileData[] = [];
                let taxi: ProcessedTravelFileData[] = [];
                let accommodationCosts: ProcessedTravelFileData[] = [];
                let travelIncidentalCosts: ProcessedTravelFileData[] = [];

                if (stepAll?.companyVehicle?.length && stepAll.companyVehicle.length > 0) {
                    companyVehicle = stepAll.companyVehicle
                        .map((item, index: number) => {
                            if (item?.fuelReceipt?.name) {
                                return {
                                    file: item.fuelReceipt,
                                    fileName: `companyVehicle_${timestamp}_${index}${getFileExtension(item.fuelReceipt.name)}`,
                                };
                            }
                            return null;
                        })
                        .filter((item): item is ProcessedTravelFileData => item !== null);
                }

                if (stepAll?.taxi?.length && stepAll.taxi.length > 0) {
                    taxi = stepAll.taxi
                        .map((item, index: number) => {
                            if (item?.receipts?.name) {
                                return {
                                    file: item.receipts,
                                    fileName: `taxi_${timestamp}_${index}${getFileExtension(item.receipts.name)}`,
                                };
                            }
                            return null;
                        })
                        .filter((item): item is ProcessedTravelFileData => item !== null);
                }

                if (stepAll?.overnightCosts?.length && stepAll.overnightCosts.length > 0) {
                    accommodationCosts = stepAll.overnightCosts
                        .map((item, index: number) => {
                            if (item?.receipts?.name) {
                                return {
                                    file: item.receipts,
                                    fileName: `accommodationCosts_${timestamp}_${index}${getFileExtension(item.receipts.name)}`,
                                };
                            }
                            return null;
                        })
                        .filter((item): item is ProcessedTravelFileData => item !== null);
                }

                if (stepAll?.travelIncidentalCosts?.length && stepAll.travelIncidentalCosts.length > 0) {
                    travelIncidentalCosts = stepAll.travelIncidentalCosts
                        .map((item, index: number) => {
                            if (item?.receipts?.name) {
                                return {
                                    file: item.receipts,
                                    fileName: `travelIncidentalCosts_${timestamp}_${index}${getFileExtension(item.receipts.name)}`,
                                };
                            }
                            return null;
                        })
                        .filter((item): item is ProcessedTravelFileData => item !== null);
                }

                const allFiles = [...companyVehicle, ...taxi, ...accommodationCosts, ...travelIncidentalCosts];

                if (allFiles?.length > 0) {
                    const formData = new FormData();

                    allFiles.forEach((file: ProcessedTravelFileData) => {
                        formData.append("travelExpenseFormFiles", file.file, file.fileName);
                        formData.append("originalFileNames[]", file.file.name);
                    });

                    try {
                        const pdfs = await saveTravelExpensesPdfs(formData);

                        if (pdfs?.status === 200) {
                            const mergedFileName = pdfs?.data;
                            const formDataResult: PdfGenerationData = {
                                ...stepAll,
                                companyVehicle: stepAll?.companyVehicle?.map((item) => {
                                    return {
                                        ...item,
                                        fuelReceipt:
                                            typeof item?.fuelReceipt === "object" && item?.fuelReceipt?.name
                                                ? item.fuelReceipt.name
                                                : undefined,
                                    };
                                }),
                                taxi: stepAll?.taxi?.map((item) => {
                                    return {
                                        ...item,
                                        receipts:
                                            typeof item?.receipts === "object" && item?.receipts?.name
                                                ? item.receipts.name
                                                : undefined,
                                    };
                                }),
                                overnightCosts: stepAll?.overnightCosts?.map((item) => {
                                    return {
                                        ...item,
                                        receipts:
                                            typeof item?.receipts === "object" && item?.receipts?.name
                                                ? item.receipts.name
                                                : undefined,
                                    };
                                }),
                                travelIncidentalCosts: stepAll?.travelIncidentalCosts?.map((item) => {
                                    return {
                                        ...item,
                                        receipts:
                                            typeof item?.receipts === "object" && item?.receipts?.name
                                                ? item.receipts.name
                                                : undefined,
                                    };
                                }),
                                mergedFileName: typeof mergedFileName === "string" ? mergedFileName : undefined,
                            };
                            generatePdfFn(formDataResult);
                        }
                    } catch {
                        toast.error("etwas ist schief gelaufen");
                    }
                } else {
                    generatePdfFn(stepAll);
                }
            } else {
                generatePdfFn(stepAll);
            }
        }
        if (activeStep === 4) {
            setLoading(true);
            setActiveStep(1);
            reset();
            dispatch({
                type: "CONTROLLED_VALUES",
                payload: {
                    controlledValues: {
                        startDate: null,
                        endDate: null,
                        salutation: null,
                        emailAddress: null,
                        specialistPsychotherapist: null,
                        birthDate: null,
                        address: null,
                        type: null,
                        cancellationTreatmentDate: null,
                        iban: null,
                        iAgree: false,
                        start: null,
                        end: null,
                        reimbursementType: null,
                        travelType: null,
                        trainingCompleted: false,
                        gotCredit: false,
                        submissionDate: null,
                        increasedMealAllowance: false,
                        procedure: null,
                        additionalQualificationOption: {
                            emdr: false,
                            childAndAdolescentPsychotherapy: false,
                            groupPsychotherapy: false,
                            pmrAutogenicTrainingAndHypnosis: false,
                        },
                        biller: null,
                    },
                },
            });
            dispatch({
                type: "UPLOADED_ATTACHMENTS",
                payload: {
                    uploadedAttachments: [],
                },
            });
            dispatch({
                type: "INDIVIDUAL_PARTICIPATION",
                payload: {
                    individualParticipation: [
                        {
                            eventTitle: "",
                            startDate: null,
                            endDate: null,
                            teachingUnits: "",
                            type: null,
                            points: "",
                            videoId: "",
                            acknowledgeNumber: "",
                            supervisor: "",
                        },
                    ],
                },
            });
            dispatch({
                type: "CLEAR_TRAVEL_COSTS",
            });
            dispatch({
                type: "CLEAR_COMPLETION_CERTIFICATE",
            });
        } else {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const steps: string[] = ["Formular wählen", "Ihre Angaben", "Preview", "Abschluss"];

    return (
        <>
            <div className="main-content">
                <div className="user-main-content bg-f8f8f8 flex w-full flex-col items-center px-44 py-14">
                    <div className="form-middle">
                        <Box sx={{ width: "100%" }} className="stepperstopNav">
                            <Steppers activeStep={activeStep} steps={steps} />
                            <Form<FormsPageData>
                                onSubmit={handleFormSubmit}
                                mode="onSubmit"
                                reValidateMode="onChange"
                                defaultValues={{
                                    salutation: "",
                                    title: "",
                                    firstName: "",
                                    lastName: "",
                                    streetAndHouseNumber: "",
                                    postalCode: "",
                                    city: "",
                                    country: "",
                                    address: "",
                                    subject: "",
                                    customText: "",
                                    specialistPsychotherapist: "",
                                    iban: "",
                                }}
                            >
                                {() => (
                                    <>
                                        {activeStep === 1 && <Step1 setActiveStep={setActiveStep} />}
                                        {activeStep === 2 && <Step2 />}
                                        {activeStep === 3 && (
                                            <div style={{ paddingTop: 40 }}>
                                                <div className="step3Background">
                                                    <div
                                                        className="draftText"
                                                        style={{
                                                            position: "absolute",
                                                            fontFamily: "Metropolis",
                                                            fontStyle: "normal",
                                                            fontWeight: 600,
                                                            fontSize: 180,
                                                            textAlign: "center",
                                                            color: "#363F4A",
                                                            transform: "rotate(-51.41deg)",
                                                            display: "inline-block",
                                                            marginBottom: 267,
                                                            marginRight: 200,
                                                            marginTop: 400,
                                                            marginLeft: 220,
                                                        }}
                                                    >
                                                        DRAFT
                                                    </div>
                                                    <Step3 />
                                                </div>
                                            </div>
                                        )}
                                        {activeStep === 4 && <Step4 />}
                                        {activeStep !== 1 && (
                                            <Grid container>
                                                <Grid size={12}>
                                                    <Box
                                                        className="pedding-0"
                                                        sx={{
                                                            display: "flex",
                                                            flexDirection: "row",
                                                            pt: 4,
                                                            pl: 1,
                                                            pr: 1,
                                                        }}
                                                    >
                                                        <Button
                                                            color="inherit"
                                                            disabled={activeStep === 0}
                                                            onClick={handleBack}
                                                            sx={{
                                                                mr: 1,
                                                                background: "#E2F2F2",
                                                                borderRadius: 28,
                                                                color: "var(--color-primary)",
                                                                width: 87,
                                                                height: 42,
                                                            }}
                                                        >
                                                            Zurück
                                                        </Button>
                                                        <Box sx={{ flex: "1 1 auto" }} />
                                                        <Button
                                                            type="submit"
                                                            sx={{
                                                                "&:hover": {
                                                                    background: "var(--color-primary)",
                                                                },
                                                                background: "var(--color-primary)",
                                                                borderRadius: 28,
                                                                color: "#fff",
                                                                width: 111,
                                                                height: 42,
                                                            }}
                                                        >
                                                            {activeStep === 4 ? "Bestätigen" : "Fortfahren"}
                                                        </Button>
                                                    </Box>
                                                </Grid>
                                            </Grid>
                                        )}
                                    </>
                                )}
                            </Form>
                        </Box>
                    </div>
                </div>
            </div>
        </>
    );
}
