"use client";

import React from "react";
import ConsentForm from "@components/multiStepForm/consentForm";
import { useStepContext } from "@context/stepContext";
import IntentionForm from "@components/multiStepForm/intentionForm";
import PersonalInfoForm from "@components/multiStepForm/personalInfoForm";
import CubeRotationInstruction from "@components/multiStepForm/cubeRotationInstruction";
import CubeRotationTest from "@components/multiStepForm/cubeRotationTest";
import TherapyOrientationQuestionnaire from "@components/multiStepForm/therapyOrientationQuestionnaire";
import HexacoQuestions1to50 from "@components/multiStepForm/hexacoQuestions1to50";
import HexacoQuestions151to200 from "@components/multiStepForm/hexacoQuestions151to200";
import HexacoQuestions51to100 from "@components/multiStepForm/hexacoQuestions51to100";
import HexacoQuestions101to150 from "@components/multiStepForm/hexacoQuestions101to150";
import CompletionFeedbackForm from "@components/multiStepForm/completionFeedbackForm";

const Assessment1a = () => {
    const { activeStep } = useStepContext();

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
