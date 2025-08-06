"use client";

import React, { useEffect, useRef } from "react";
import ConsentForm from "@components/multiStepForm/consent/consentForm";
import { useStepContext } from "@context/stepContext";
import IntentionForm from "@components/multiStepForm/intention/intentionForm";
import PersonalInfoForm from "@components/multiStepForm/personalInfo/personalInfoForm";
import CubeRotationInstruction from "@components/multiStepForm/cognitive/cubeRotationInstruction";
import CubeRotationTest from "@components/multiStepForm/cognitive/cubeRotationTest";
import TherapyOrientationQuestionnaire from "@components/multiStepForm/questionnaires/therapyOrientationQuestionnaire";
import HexacoQuestions1to50 from "@components/multiStepForm/questionnaires/hexacoQuestions1to50";
import HexacoQuestions151to200 from "@components/multiStepForm/questionnaires/hexacoQuestions151to200";
import HexacoQuestions51to100 from "@components/multiStepForm/questionnaires/hexacoQuestions51to100";
import HexacoQuestions101to150 from "@components/multiStepForm/questionnaires/hexacoQuestions101to150";
import CompletionFeedbackForm from "@components/multiStepForm/completion/completionFeedbackForm";

const Assessment1a = () => {
    const { activeStep, setActiveStep } = useStepContext();
    const hasInitialized = useRef(false);

    // Reset activeStep to 1 only on initial page load or refresh
    useEffect(() => {
        if (!hasInitialized.current) {
            setActiveStep(1);
            hasInitialized.current = true;
        }
    }, [setActiveStep]);

    return (
        <>
            {activeStep === 1 && <ConsentForm />}
            {activeStep === 2 && <IntentionForm />}
            {activeStep === 3 && <PersonalInfoForm />}
            {activeStep === 4 && <CubeRotationInstruction />}
            {activeStep === 5 && <CubeRotationTest />}
            {activeStep === 6 && <TherapyOrientationQuestionnaire />}
            {activeStep === 7 && <HexacoQuestions1to50 />}
            {activeStep === 8 && <HexacoQuestions51to100 />}
            {activeStep === 9 && <HexacoQuestions101to150 />}
            {activeStep === 10 && <HexacoQuestions151to200 />}
            {activeStep === 11 && <CompletionFeedbackForm />}
        </>
    );
};

export default Assessment1a;
