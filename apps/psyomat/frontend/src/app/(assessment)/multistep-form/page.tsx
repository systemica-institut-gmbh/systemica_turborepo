"use client";

import React, { useEffect } from "react";
import ConsentForm from "@components/multiStepForm/consentForm";
import { useStepContext } from "@context/stepContext";

const Assessment1a = () => {
    const { activeStep, setActiveStep } = useStepContext();

    useEffect(() => {
        setActiveStep(1);
    }, [setActiveStep]);

    return (
        <>
            {activeStep === 1 && <ConsentForm />}
            {/* {activeStep === 2 && <Assessment1b />} */}
            {/*  {activeStep === 3 && <Assessment1c />}
      {activeStep === 4 && <Cognitiveinstruction />}
      {activeStep === 5 && <Cognitiveitem />}
      {activeStep === 6 && <Personalityitems />}
      {activeStep === 7 && <PersonallyCheck />}
      {activeStep === 8 && <PersonallyCheckTest />}
      {activeStep === 9 && <PersonallyCheckTest2 />}
      {activeStep === 10 && <PersonallyCheckTest3 />}
      {activeStep === 11 && <Abschluss />} */}
        </>
    );
};

export default Assessment1a;
