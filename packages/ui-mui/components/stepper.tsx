"use client";

import { Box, Step, StepIcon, StepLabel, Stepper, StepIconProps } from "@mui/material";
import React from "react";

interface SteppersProps {
    activeStep: number;
    steps: string[];
    children?: React.ReactNode;
}

const Steppers: React.FC<SteppersProps> = ({ activeStep, steps, children }) => {
    return (
        <Box sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep - 1}>
                {steps.map((label: string) => {
                    const stepProps = {};
                    const labelProps = {};

                    return (
                        <Step
                            key={label}
                            {...stepProps}
                            sx={{
                                "& .MuiSvgIcon-root ": {
                                    width: 40,
                                    height: 40,
                                    fontFamily: "Metropolis",
                                    fontStyle: "normal",
                                    fontWeight: 700,
                                    fontSize: 20,
                                },
                            }}
                        >
                            <StepLabel
                                className='stepLabel'
                                {...labelProps}
                                sx={{
                                    "& .MuiStepLabel-label": {
                                        fontSize: 18,
                                        fontFamily: "Inter",
                                        fontStyle: "normal",
                                        fontWeight: 500,
                                    },
                                }}
                                StepIconComponent={(props: StepIconProps) => (
                                    <StepIcon
                                        {...props}
                                        icon={props.icon}
                                        active={props.active || props.completed}
                                        completed={false}
                                    />
                                )}
                            >
                                {label}
                            </StepLabel>
                        </Step>
                    );
                })}
                {children}
            </Stepper>
        </Box>
    );
};

export default Steppers; 