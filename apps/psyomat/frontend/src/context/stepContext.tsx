"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface AssessmentData {
    assestment_1a_1: string;
    assestment_1a_2: string;
}

interface ResultData {
    DATETIME: string;
    section: string;
    data: Record<string, string>;
}

interface StepContextType {
    activeStep: number;
    setActiveStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    resetSteps: () => void;
    assessmentData: AssessmentData | null;
    setAssessmentData: (data: AssessmentData) => void;
    resultData: ResultData[];
    addResultData: (data: ResultData) => void;
    clearData: () => void;
}

const StepContext = createContext<StepContextType | undefined>(undefined);

interface StepProviderProps {
    children: ReactNode;
}

export const StepProvider: React.FC<StepProviderProps> = ({ children }) => {
    const [activeStep, setActiveStepState] = useState(1);
    const [assessmentData, setAssessmentDataState] = useState<AssessmentData | null>(null);
    const [resultData, setResultDataState] = useState<ResultData[]>([]);

    const setActiveStep = (step: number) => {
        setActiveStepState(step);
    };

    const nextStep = () => {
        setActiveStepState((prev) => prev + 1);
    };

    const prevStep = () => {
        setActiveStepState((prev) => Math.max(1, prev - 1));
    };

    const resetSteps = () => {
        setActiveStepState(1);
    };

    const setAssessmentData = (data: AssessmentData) => {
        setAssessmentDataState(data);
    };

    const addResultData = (data: ResultData) => {
        setResultDataState((prev) => [...prev, data]);
    };

    const clearData = () => {
        setAssessmentDataState(null);
        setResultDataState([]);
    };

    const value: StepContextType = {
        activeStep,
        setActiveStep,
        nextStep,
        prevStep,
        resetSteps,
        assessmentData,
        setAssessmentData,
        resultData,
        addResultData,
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
