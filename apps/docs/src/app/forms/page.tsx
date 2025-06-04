'use client';

import { Box, Button, Grid } from "@mui/material";
import { useState } from "react";
import Form from "@ui-mui/form";
import Steppers from "@ui-mui/stepper";
import Step1 from "@components/pages/forms/step1";
import Step2 from "@components/pages/forms/step2";
import Step3 from "@components/pages/forms/step3";

// Define the form data interface
interface FormData {
    // Personal Information
    salutation?: string;
    title?: string;
    firstName?: string;
    lastName?: string;
    streetAndHouseNumber?: string;
    postalCode?: string;
    city?: string;
    country?: string;
    birthDate?: Date;
    birthPlace?: string;

    // Training Certificate
    address?: string;
    startDate?: Date;
    endDate?: Date;

    // Individual Certificate
    subject?: string;
    customText?: string;

    // Continuing Education Certificate
    specialistPsychotherapist?: string;

    // IBAN (for specific steps)
    iban?: string;

    // Other form fields as needed
    [key: string]: unknown;
}

export default function FormPage() {
    const [activeStep, setActiveStep] = useState(1);

    const handleFormSubmit = async (data: FormData) => {
        console.log('Form submitted with data:', data);
        // Handle form submission logic here
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const steps: string[] = ["Formular wählen", "Ihre Angaben", "Preview", "Abschluss"];

    return (
        <div className="main-content">
            <div className="user-main-content py-14 px-44 w-full flex flex-col items-center bg-f8f8f8">
                <div className="form-middle">
                    <Box sx={{ width: "100%" }} className="stepperstopNav">
                        <Steppers activeStep={activeStep} steps={steps} />
                        <Form<FormData>
                            onSubmit={handleFormSubmit}
                            mode="onSubmit"
                            reValidateMode="onChange"
                            defaultValues={{
                                salutation: '',
                                title: '',
                                firstName: '',
                                lastName: '',
                                streetAndHouseNumber: '',
                                postalCode: '',
                                city: '',
                                country: '',
                                address: '',
                                subject: '',
                                customText: '',
                                specialistPsychotherapist: '',
                                iban: '',
                            }}
                        >
                            {() => (
                                <>
                                    {activeStep === 1 && (
                                        <Step1 setActiveStep={setActiveStep} />
                                    )}
                                    {activeStep === 2 && (
                                        <Step2 />
                                    )}
                                    {activeStep === 3 && (
                                        <Step3 />
                                    )}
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
                                                    }}>
                                                    <Button
                                                        color="inherit"
                                                        disabled={activeStep === 0}
                                                        onClick={handleBack}
                                                        sx={{
                                                            mr: 1,
                                                            background: "#E2F2F2",
                                                            borderRadius: 28,
                                                            color: "#005859",
                                                            width: 87,
                                                            height: 42,
                                                        }}>
                                                        Zurück
                                                    </Button>
                                                    <Box sx={{ flex: "1 1 auto" }} />
                                                    <Button
                                                        type="submit"
                                                        sx={{
                                                            "&:hover": {
                                                                background: "#005859",
                                                            },
                                                            "background": "#005859",
                                                            "borderRadius": 28,
                                                            "color": "#fff",
                                                            "width": 111,
                                                            "height": 42,
                                                        }}>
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
    );
} 