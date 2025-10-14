"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface AssessmentData {
    [key: string]: string;
}

interface AssessmentScoreData {
    [key: string]: any;
}

interface ResultData {
    DATETIME: string;
    section: string;
    data: Record<string, string>;
}

interface PdfData {
    [key: string]: any;
}

interface StepContextType {
    activeStep: number;
    setActiveStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    resetSteps: () => void;
    assessmentData: AssessmentData | null;
    setAssessmentData: (data: AssessmentData) => void;
    clearAssessmentData: () => void;
    assessmentScoreData: AssessmentScoreData;
    setAssessmentScoreData: (data: AssessmentScoreData) => void;
    clearAssessmentScoreData: () => void;
    resultData: ResultData[];
    setResultData: (data: ResultData[]) => void;
    addResultData: (data: ResultData) => void;
    pdfData: PdfData;
    setPdfData: (data: PdfData) => void;
    cognitiveTime: string | null;
    setCognitiveTime: (time: string | null) => void;
    clearData: () => void;
}

const StepContext = createContext<StepContextType | undefined>(undefined);

interface StepProviderProps {
    children: ReactNode;
}

export const StepProvider: React.FC<StepProviderProps> = ({ children }) => {
    // Initialize state from localStorage if available
    const [activeStep, setActiveStepState] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("psyomat_activeStep");
            return saved ? parseInt(saved, 10) : 1;
        }
        return 1;
    });

    const [assessmentData, setAssessmentDataState] = useState<AssessmentData | null>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("psyomat_assessmentData");
            return saved ? JSON.parse(saved) : null;
        }
        return null;
    });

    const [resultData, setResultDataState] = useState<ResultData[]>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("psyomat_resultData");
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    const [assessmentScoreData, setAssessmentScoreDataState] = useState<AssessmentScoreData>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("psyomat_assessmentScoreData");
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });

    const [pdfData, setPdfDataState] = useState<PdfData>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("psyomat_pdfData");
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });

    const [cognitiveTime, setCognitiveTimeState] = useState<string | null>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("psyomat_cognitiveTime");
            return saved ? saved : null;
        }
        return null;
    });

    const setActiveStep = (step: number) => {
        setActiveStepState(step);
        if (typeof window !== "undefined") {
            localStorage.setItem("psyomat_activeStep", step.toString());
        }
    };

    const nextStep = () => {
        setActiveStepState((prev) => {
            const newStep = prev + 1;
            if (typeof window !== "undefined") {
                localStorage.setItem("psyomat_activeStep", newStep.toString());
            }
            return newStep;
        });
    };

    const prevStep = () => {
        setActiveStepState((prev) => {
            const newStep = Math.max(1, prev - 1);
            if (typeof window !== "undefined") {
                localStorage.setItem("psyomat_activeStep", newStep.toString());
            }
            return newStep;
        });
    };

    const resetSteps = () => {
        setActiveStepState(1);
        if (typeof window !== "undefined") {
            localStorage.setItem("psyomat_activeStep", "1");
        }
    };

    const setAssessmentData = (data: AssessmentData) => {
        setAssessmentDataState((prev) => {
            const newData = { ...prev, ...data };
            if (typeof window !== "undefined") {
                localStorage.setItem("psyomat_assessmentData", JSON.stringify(newData));
            }
            return newData;
        });
    };

    const clearAssessmentData = () => {
        setAssessmentDataState({});
        if (typeof window !== "undefined") {
            localStorage.removeItem("psyomat_assessmentData");
        }
    };

    const setAssessmentScoreData = (data: AssessmentScoreData) => {
        setAssessmentScoreDataState((prev) => {
            const newData = { ...prev, ...data };
            if (typeof window !== "undefined") {
                localStorage.setItem("psyomat_assessmentScoreData", JSON.stringify(newData));
            }
            return newData;
        });
    };

    const clearAssessmentScoreData = () => {
        setAssessmentScoreDataState({});
        if (typeof window !== "undefined") {
            localStorage.removeItem("psyomat_assessmentScoreData");
        }
    };

    const setResultData = (data: ResultData[]) => {
        setResultDataState(data);
        if (typeof window !== "undefined") {
            localStorage.setItem("psyomat_resultData", JSON.stringify(data));
        }
    };

    const addResultData = (data: ResultData) => {
        setResultDataState((prev) => {
            const newResultData = [...prev, data];
            if (typeof window !== "undefined") {
                localStorage.setItem("psyomat_resultData", JSON.stringify(newResultData));
            }
            return newResultData;
        });
    };

    const setPdfData = (data: PdfData) => {
        setPdfDataState(data);
        if (typeof window !== "undefined") {
            localStorage.setItem("psyomat_pdfData", JSON.stringify(data));
        }
    };

    const setCognitiveTime = (time: string | null) => {
        setCognitiveTimeState(time);
        if (typeof window !== "undefined") {
            if (time) {
                localStorage.setItem("psyomat_cognitiveTime", time);
            } else {
                localStorage.removeItem("psyomat_cognitiveTime");
            }
        }
    };

    const clearData = () => {
        setAssessmentDataState({});
        setAssessmentScoreDataState({});
        setResultDataState([]);
        setPdfDataState({});
        setCognitiveTimeState(null);
        if (typeof window !== "undefined") {
            localStorage.removeItem("psyomat_activeStep");
            localStorage.removeItem("psyomat_assessmentData");
            localStorage.removeItem("psyomat_assessmentScoreData");
            localStorage.removeItem("psyomat_resultData");
            localStorage.removeItem("psyomat_pdfData");
            localStorage.removeItem("psyomat_cognitiveTime");
        }
    };

    const value: StepContextType = {
        activeStep,
        setActiveStep,
        nextStep,
        prevStep,
        resetSteps,
        assessmentData,
        setAssessmentData,
        clearAssessmentData,
        assessmentScoreData,
        setAssessmentScoreData,
        clearAssessmentScoreData,
        resultData,
        setResultData,
        addResultData,
        pdfData,
        setPdfData,
        cognitiveTime,
        setCognitiveTime,
        clearData,
    };

    return <StepContext.Provider value={value}>{children}</StepContext.Provider>;
};

export const useStepContext = (): StepContextType => {
    const context = useContext(StepContext);
    if (context === undefined) {
        throw new Error("useStepContext must be used within a StepProvider");
    }
    return context;
};
