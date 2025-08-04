"use client";

import React from "react";
import { StepProvider } from "../../context/stepContext";

export default function AssessmentLayout({ children }: { children: React.ReactNode }) {
    return (
        <StepProvider>
            <div className="main-content">{children}</div>
        </StepProvider>
    );
}
