"use client";

import { Fragment, useContext, useEffect, useState } from "react";
import Steppers from "@ui-mui/stepper";
import Options from "@components/pages/steps/options";
import { StepsContext } from "@context/steps.context";
import { useLoading } from "@context/loading.context";
import { Box, Button, Grid } from "@mui/material";
import ResourceDiagnosticsStep1 from "@components/pages/steps/step1/resourceDiagnostics";
import Help from "@components/pages/steps/step1/components/help";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axiosInstance from "@utils/axiosInstance";
import type { ResourceArrayItem, ResourceItem, SocialNetworkItem } from "@app-types/index";
import ResourceDiagnosticsStep2 from "@components/pages/steps/step2/resourceDiagnostics";
import Step3 from "@components/pages/steps/step3";
import SocialNetworkStep1 from "@components/pages/steps/step1/socialNetwork";
import SocialNetworkStep2 from "@components/pages/steps/step2/socialNetwork";
import RelationDetail from "@components/pages/steps/step2/components/relationDetail";
import SporlAnalysisStep1 from "@components/pages/steps/step1/sporlAnalysis";
import SporlAnalysisStep2 from "@components/pages/steps/step2/sporlAnalysis";
import BiographicalLifelineStep1 from "@components/pages/steps/step1/biographicalLifeline";
import BiographicalLifelineStep2 from "@components/pages/steps/step2/biographicalLifeline";
import SystemAnalysisStep1 from "@components/pages/steps/step1/systemAnalysis";
import SystemAnalysisStep2 from "@components/pages/steps/step2/systemAnalysis";

const Steps = () => {
    const [activeStep, setActiveStep] = useState(0);
    const { state, dispatch } = useContext(StepsContext);
    const { setLoading } = useLoading();
    const [step2Count, setStep2Count] = useState(0);
    const [subpagesCount, setSubpagesCount] = useState(0);
    const [steps, setSteps] = useState<string[]>([]);
    const [open, setOpen] = useState(false);
    const [error, setError] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [nextClicked, setNextClicked] = useState(false);
    const [nextClickedCount, setNextClickedCount] = useState(0);
    const router = useRouter();

    useEffect(() => {
        if (state?.stepName) {
            setSteps(["Instruktion", state?.stepName, "Abschluss"]);
        }
    }, [state]);

    useEffect(() => {
        if (state?.step2?.data) {
            try {
                const data = typeof state.step2.data === "string" ? JSON.parse(state.step2.data) : state.step2.data;

                if (data.positive && data.negative) {
                    const totalCount = data.positive.length + data.negative.length;
                    setSubpagesCount(totalCount);
                }
            } catch (error) {
                console.error("Error parsing step2 data:", error);
            }
        }
    }, [state?.step2?.data]);

    const SubpageCounter = () => {
        if (activeStep === 2 && step2Count > 0) {
            return (
                <div className="subpage-container">
                    <div className="subpage">
                        <span className="subPageCountSpan">{`${step2Count}/${subpagesCount}`}</span>
                    </div>
                </div>
            );
        }
        return null;
    };

    const handleHelp = (openFlg = 0) => {
        if (openFlg === 1) {
            setOpen(true);
        } else {
            setOpen(false);
        }
    };

    const downloadPdfFromBase64 = (base64String: string, fileName: string) => {
        try {
            // Decode base64 to binary
            const byteCharacters = atob(base64String);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: "application/pdf" });

            // Create download link and trigger download
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();

            // Cleanup
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading PDF:", error);
            toast.error("PDF konnte nicht heruntergeladen werden.");
        }
    };

    const containsAPZ = (arr: ResourceArrayItem[]) => {
        const values = arr
            .filter(
                (item: ResourceArrayItem) =>
                    typeof item.rowIndex === "number" && item.rowIndex >= 0 && item.rowIndex <= 10
            )
            .map((item) => item.value)
            .join("");

        const aCount = values.split("A").length - 1;
        const pCount = values.split("P").length - 1;
        const zCount = values.split("Z").length - 1;

        return aCount === 1 && pCount === 1 && zCount === 1;
    };

    const hasEmtyResourceNonEmtyOtherArr = (data: ResourceItem[], flag = 0) => {
        const filteredData = data.filter((item: ResourceItem) => {
            const isResourceNotBlank = item.resource.trim() !== "";
            const areOtherArrValuesNotBlank = item.otherArray.some((arr: ResourceArrayItem) => arr.value.trim() !== "");
            return isResourceNotBlank || areOtherArrValuesNotBlank;
        });

        if (flag) {
            if (filteredData?.length > 0) {
                return filteredData.some((item: ResourceItem) => {
                    const isZeroToTenFilled = item?.otherArray?.some(
                        (arr: ResourceArrayItem) => arr?.rowIndex !== "R" && arr?.value !== ""
                    );
                    const containsAPZa = isZeroToTenFilled && containsAPZ(item?.otherArray);
                    const valueR = item?.otherArray[item?.otherArray?.length - 1]?.value;
                    const parseIntValue = parseInt(valueR || ""); // R value
                    const contains0to10Ra =
                        typeof parseIntValue === "number" &&
                        !isNaN(parseIntValue) &&
                        parseIntValue >= 0 &&
                        parseIntValue <= 10;

                    const isResourceEmpty = item?.resource?.trim() === "";
                    const arrRowI = item?.otherArray[item?.otherArray?.length - 1]?.rowIndex;
                    return isResourceEmpty || !containsAPZa || (arrRowI === "R" && !contains0to10Ra);
                });
            } else {
                return true;
            }
        } else {
            return filteredData;
        }
    };

    const isSocialNetworkValid = (item: SocialNetworkItem) => {
        const age = item?.age !== "" ? parseInt(item?.age) : NaN;
        return (
            (item.name === "" &&
                (item.gender !== "" ||
                    item?.age !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item.relationshipType !== "")) ||
            (item.gender === "" &&
                (item.name !== "" ||
                    item?.age !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item.relationshipType !== "")) ||
            (item?.age === "" &&
                (item.name !== "" ||
                    item.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item.relationshipType !== "")) ||
            (!isNaN(age) && (age < 0 || age > 100)) ||
            (item.contactFrequency === "" &&
                (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
            (item.relationshipDuration === "" &&
                (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
            (item.relationshipQuality === "" &&
                (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item?.relationshipType !== ""))
        );
    };

    const handleNext = async () => {
        setError(false);
        setErrorMsg("");
        if (activeStep === 3) {
            setLoading(true);
            try {
                const otherUserData = localStorage.getItem("dia-user-data");
                let stepDatas = {};
                if (state?.step === 1 && state?.step1?.data) {
                    const filteredArray = hasEmtyResourceNonEmtyOtherArr(state?.step1?.data);
                    stepDatas = {
                        ...state,
                        step1: {
                            ...state?.step1,
                            data: JSON.stringify(filteredArray),
                        },
                    };
                }
                if (state?.step === 2 && state?.step2?.data) {
                    const otherArrSorted = state?.step2?.data;
                    stepDatas = {
                        ...state,
                        step2: {
                            ...state?.step2,
                            data: JSON.stringify(otherArrSorted),
                        },
                    };
                }

                if (state?.step === 3 && state?.step3?.data) {
                    const otherArrSorted = state?.step3?.data;
                    const filteredData = otherArrSorted?.filter(
                        (item) =>
                            item.keyword !== "" &&
                            item.yearOfLife !== "" &&
                            item.valence !== "" &&
                            item.intensity !== "" &&
                            item.description !== ""
                    );
                    stepDatas = {
                        ...state,
                        step3: {
                            ...state?.step3,
                            data: JSON.stringify(filteredData),
                        },
                    };
                }

                if (state?.step === 4 && state?.step4?.data) {
                    const otherArrSorted = state?.step4?.data;
                    stepDatas = {
                        ...state,
                        step4: {
                            ...state?.step4,
                            data: JSON.stringify(otherArrSorted),
                        },
                    };
                }

                if (state?.step === 5 && state?.step5?.data) {
                    const otherArrSorted = state?.step5?.data;
                    stepDatas = {
                        ...state,
                        step5: {
                            ...state?.step5,
                            data: JSON.stringify(otherArrSorted),
                        },
                    };
                }

                const postDatas = {
                    stepData: stepDatas,
                    userData: JSON.parse(otherUserData ?? ""),
                };
                const responseData = await axiosInstance.post("/generatePdf", postDatas);
                if (responseData?.status === 200) {
                    // Trigger immediate download if base64File is present
                    if (responseData?.data?.data?.base64File && responseData?.data?.data?.file_name) {
                        downloadPdfFromBase64(responseData.data.data.base64File, responseData.data.data.file_name);
                    }

                    dispatch({ type: "INITIAL_STATE" });
                    setActiveStep(0);
                    setLoading(false);
                    toast.success("Aktion erfolgreich ausgeführt.");
                }
            } catch {
                toast.error("Leider kam es zu einem Fehler. Bitte probieren Sie es ernuet.");
                router.replace("/");
            }
        } else if (activeStep === 2) {
            if (state?.step === 1 && state?.step1?.data) {
                const checkEmpty = hasEmtyResourceNonEmtyOtherArr(state?.step1?.data, 1);
                if (checkEmpty) {
                    if (nextClickedCount === 0) {
                        setNextClicked(true);
                        setNextClickedCount(1);
                    }
                    setError(true);
                    return false;
                } else {
                    setNextClicked(false);
                    setActiveStep((prevActiveStep) => prevActiveStep + 1);
                }
            } else if (state?.step === 2 && state?.step2?.data) {
                const otherArrSorted = state?.step2?.data;
                const positiveData = otherArrSorted?.positive?.filter((item) => item?.name !== "");
                const negativeData = otherArrSorted?.negative?.filter((item) => item?.name !== "");
                const positiveValid = otherArrSorted?.positive?.filter((item) => isSocialNetworkValid(item));
                const negativeValid = otherArrSorted?.negative?.filter((item) => isSocialNetworkValid(item));
                if (
                    positiveData?.length === 0 ||
                    negativeData?.length === 0 ||
                    positiveValid?.length > 0 ||
                    negativeValid?.length > 0
                ) {
                    if (nextClickedCount === 0) {
                        setNextClicked(true);
                        setNextClickedCount(1);
                    }
                    setError(true);
                    return false;
                } else {
                    setNextClicked(false);
                    const subpagesCounts = positiveData?.length + negativeData?.length;
                    setSubpagesCount(subpagesCounts);
                    if (subpagesCounts === step2Count) {
                        setActiveStep((prevActiveStep) => prevActiveStep + 1);
                    } else {
                        setStep2Count((prev) => prev + 1);
                    }
                }
            } else if (state?.step === 3 && state?.step3?.data) {
                const data = state?.step3?.data;
                if (data?.length > 0) {
                    const validData = data?.filter((item) => {
                        const intensity = item?.intensity !== "" ? parseInt(item?.intensity) : NaN;
                        const yearOfLife = item?.yearOfLife !== "" ? parseInt(item?.yearOfLife) : NaN;
                        return (
                            (item?.keyword === "" &&
                                (item?.yearOfLife !== "" ||
                                    item?.valence !== "" ||
                                    item?.intensity !== "" ||
                                    item?.description !== "")) ||
                            (item?.yearOfLife === "" &&
                                (item?.keyword !== "" ||
                                    item?.valence !== "" ||
                                    item?.intensity !== "" ||
                                    item?.description !== "")) ||
                            (!isNaN(yearOfLife) && yearOfLife < 0) ||
                            (item?.valence === "" &&
                                (item?.keyword !== "" ||
                                    item?.yearOfLife !== "" ||
                                    item?.intensity !== "" ||
                                    item?.description !== "")) ||
                            (item?.intensity === "" &&
                                (item?.keyword !== "" ||
                                    item?.yearOfLife !== "" ||
                                    item?.valence !== "" ||
                                    item?.description !== "")) ||
                            (!isNaN(intensity) && (intensity < 0 || intensity > 10)) ||
                            (item?.description === "" &&
                                (item?.keyword !== "" ||
                                    item?.yearOfLife !== "" ||
                                    item?.intensity !== "" ||
                                    item?.valence !== ""))
                        );
                    });

                    const filteredData = data?.filter(
                        (item) =>
                            item.keyword !== "" &&
                            item.yearOfLife !== "" &&
                            item.valence !== "" &&
                            item.intensity !== "" &&
                            item.description !== ""
                    );

                    if (filteredData?.length === 0 || validData?.length > 0) {
                        if (nextClickedCount === 0) {
                            setNextClicked(true);
                            setNextClickedCount(1);
                        }
                        setError(true);
                        // setErrorMsg("Bitte alle leeren Ressourceneinträge löschen.");
                        return false;
                    } else {
                        setNextClicked(false);
                        setActiveStep((prevActiveStep) => prevActiveStep + 1);
                    }
                }
            } else if (state?.step === 4 && state?.step4?.data) {
                const otherArrSorted = state?.step4?.data;
                let numberOfBlankValueKeys = 0;
                for (const key in otherArrSorted) {
                    if (otherArrSorted[key as keyof typeof otherArrSorted] === "") {
                        numberOfBlankValueKeys++;
                    }
                }
                if (numberOfBlankValueKeys > 0) {
                    if (nextClickedCount === 0) {
                        setNextClicked(true);
                        setNextClickedCount(1);
                    }
                    setError(true);
                    // setErrorMsg("Bitte alle leeren Ressourceneinträge löschen.");
                    return false;
                } else {
                    setNextClicked(false);
                    setActiveStep((prevActiveStep) => prevActiveStep + 1);
                }
            } else if (state?.step === 5 && state?.step5?.data) {
                const otherArrSorted = state?.step5?.data;
                let numberOfBlankValueKeys = 0;
                for (const key in otherArrSorted) {
                    if (otherArrSorted[key as keyof typeof otherArrSorted] === "") {
                        numberOfBlankValueKeys++;
                    }
                }

                if (numberOfBlankValueKeys > 0) {
                    if (nextClickedCount === 0) {
                        setNextClicked(true);
                        setNextClickedCount(1);
                    }
                    setError(true);
                    // setErrorMsg("Bitte alle leeren Ressourceneinträge löschen.");
                    return false;
                } else {
                    setNextClicked(false);
                    setActiveStep((prevActiveStep) => prevActiveStep + 1);
                }
            }
        } else {
            setLoading(false);
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
    };

    const handleBack = () => {
        if (state?.step === 2 && activeStep === 2) {
            if (step2Count === 0) {
                setActiveStep((prevActiveStep) => prevActiveStep - 1);
            } else {
                setStep2Count((prev) => prev - 1);
            }
        } else {
            setActiveStep((prevActiveStep) => prevActiveStep - 1);
        }
    };

    console.log("activeStep", activeStep);
    console.log("state?.step", state?.step);

    return (
        <div className="main-content">
            <div className="user-main-content flex w-full flex-col items-center px-44 py-14">
                <div className="form-middle">
                    {activeStep === 0 && <Options setActiveStep={setActiveStep} />}
                    {activeStep > 0 && (
                        <>
                            <Steppers activeStep={activeStep} steps={steps}>
                                <SubpageCounter />
                            </Steppers>
                            <Fragment>
                                {/* Resource Diagnostics */}
                                {activeStep === 1 && state?.step === 1 && <ResourceDiagnosticsStep1 />}
                                {activeStep === 2 && state?.step === 1 && (
                                    <ResourceDiagnosticsStep2
                                        nextClicked={nextClicked}
                                        setNextClicked={setNextClicked}
                                    />
                                )}

                                {/* Social Network */}
                                {activeStep === 1 && state?.step === 2 && <SocialNetworkStep1 />}
                                {activeStep === 2 && state?.step === 2 && step2Count === 0 && (
                                    <SocialNetworkStep2 nextClicked={nextClicked} />
                                )}
                                {activeStep === 2 && state?.step === 2 && step2Count > 0 && (
                                    <RelationDetail step2Count={step2Count} />
                                )}

                                {/* Biographische Lebenslinie */}
                                {activeStep === 1 && state?.step === 3 && <BiographicalLifelineStep1 />}
                                {activeStep === 2 && state?.step === 3 && (
                                    <BiographicalLifelineStep2
                                        nextClicked={nextClicked}
                                        setNextClicked={setNextClicked}
                                    />
                                )}

                                {/* SPORL-Analyse */}
                                {activeStep === 1 && state?.step === 4 && <SporlAnalysisStep1 />}
                                {activeStep === 2 && state?.step === 4 && (
                                    <SporlAnalysisStep2 nextClicked={nextClicked} setNextClicked={setNextClicked} />
                                )}

                                {/* Systemanalyse */}
                                {activeStep === 1 && state?.step === 5 && <SystemAnalysisStep1 />}
                                {activeStep === 2 && state?.step === 5 && (
                                    <SystemAnalysisStep2 nextClicked={nextClicked} setNextClicked={setNextClicked} />
                                )}

                                {activeStep === 3 && <Step3 />}

                                {activeStep === 2 && error && errorMsg !== "" && (
                                    <span className="validationErr">{errorMsg}</span>
                                )}

                                {activeStep > 0 && (
                                    <>
                                        <Grid container>
                                            <Grid size={{ xs: 12 }}>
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
                                                    {activeStep > 0 && (
                                                        <Button
                                                            color="inherit"
                                                            onClick={handleBack}
                                                            sx={{
                                                                mr: 1,
                                                                background: "#E2F2F2",
                                                                borderRadius: 28,
                                                                color: "#005859",
                                                                width: 87,
                                                                height: 42,
                                                            }}
                                                        >
                                                            Zurück
                                                        </Button>
                                                    )}
                                                    {activeStep === 1 && state?.step === 1 && (
                                                        <Button
                                                            color="inherit"
                                                            sx={{
                                                                mr: 1,
                                                                background: "#E2F2F2",
                                                                borderRadius: 28,
                                                                color: "#005859",
                                                                width: 80,
                                                                height: 42,
                                                            }}
                                                            onClick={() => handleHelp(1)}
                                                        >
                                                            Hilfe
                                                        </Button>
                                                    )}
                                                    <Box sx={{ flex: "1 1 auto" }} />
                                                    <Button
                                                        type="submit"
                                                        sx={{
                                                            "&:hover": {
                                                                background: "#005859",
                                                            },
                                                            background: "#005859",
                                                            borderRadius: 28,
                                                            color: "#fff",
                                                            width: 111,
                                                            height: 42,
                                                        }}
                                                        onClick={handleNext}
                                                    >
                                                        {activeStep === 3 ? "Bestätigen" : "Fortfahren"}
                                                    </Button>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </>
                                )}
                            </Fragment>
                            <Help open={open} setOpen={setOpen} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Steps;
