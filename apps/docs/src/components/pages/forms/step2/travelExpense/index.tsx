'use client';

import React, { useContext } from "react";
import { Grid, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";
import { FormContext } from "../../../../../context/forms.context";
import PrivateCar from "./privateCar";
import CompanyCar from "./companyCar";
import Taxi from "./taxi";
import FormInfo from "./formInfo";
import MealAllowance from "./mealAllowance";
import OvernightCosts from "./overnightCosts";
import TravelIncidentalCosts from "./travelIncidentalCosts";
import Checkbox from "@ui-mui/checkbox";
import { ControlledValues } from "../../../../../types/forms";

interface TravelExpenseFormData {
    iAgree: boolean; // iagree
    [key: string]: any;
}

const TravelExpenseReport: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        setValue,
        formState: { errors },
    } = useFormContext<TravelExpenseFormData>();

    return (
        <>
            {/* Formularspezifische Angaben */}
            <FormInfo />

            {/* Fahrtkosten */}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}>
                        Fahrtkosten
                    </Typography>
                </Grid>
            </Grid>

            <CompanyCar />

            <PrivateCar />

            <Taxi />

            {/* Verpflegungsmehraufwand */}
            {state?.controlledValues?.start && state?.controlledValues?.end && <MealAllowance />}

            {/* Übernachtungskosten */}
            <OvernightCosts />

            {/* Reisenebenkosten */}
            <TravelIncidentalCosts />

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                Ich bestätige ich, dass die Angaben auf dem Reisekostenabrechnung akkurat und vollständig sind.
                            </span>
                        }
                        checked={state?.controlledValues?.iAgree} // iagree
                        {...register("iAgree", { required: true })} // iagree
                        onChange={(e) => {
                            setValue("iAgree", e?.target?.checked, { // iagree
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        iAgree: e?.target?.checked, // iagree
                                    } as ControlledValues,
                                },
                            });
                        }}
                        sx={{
                            pl: [1.5, 1.5, 2.5],
                            pr: 1,
                        }}
                        icon={
                            <span
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    display: "inline-block",
                                    border: "1px solid #a4a4a4",
                                    borderRadius: "2px",
                                }}
                            />
                        }
                        checkedIcon={
                            <span
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    display: "inline-block",
                                    border: "1px solid #1E9091",
                                    borderRadius: "2px",
                                    backgroundColor: "#1E9091",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16px" height="16px">
                                    <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                </svg>
                            </span>
                        }
                    />
                    {errors.iAgree && <span className="validationErr ml-4">Dieses Feld ist ein Pflichtfeld</span>}
                </Grid>
            </Grid>
        </>
    );
};

export default TravelExpenseReport; 