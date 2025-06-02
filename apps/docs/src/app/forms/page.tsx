'use client';

import { Box, Button, Grid } from "@mui/material";
import { Fragment, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import Steppers from "@ui-mui/components/stepper"
import Step1 from "../../components/pages/forms/step1"

export default function FormPage() {
    const [activeStep, setActiveStep] = useState(1);
    const methods = useForm({ mode: "onChange" });
    const { handleSubmit, reset, setError, clearErrors } = { ...methods };
    const onSubmit = async (data: any) => {
        console.log('data', data)
    }

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    return (
        <div className="main-content">
            <div className="user-main-content py-14 px-44 w-full flex flex-col items-center bg-f8f8f8">
                <div className="form-middle">
                    <Box sx={{ width: "100%" }} className="stepperstopNav">
                        <Steppers activeStep={activeStep} />
                        <Fragment>
                            <FormProvider {...methods}>
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <Step1 setActiveStep={setActiveStep} />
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
                                </form>
                            </FormProvider>
                        </Fragment>
                    </Box>
                </div>
            </div>
        </div>
    );
} 