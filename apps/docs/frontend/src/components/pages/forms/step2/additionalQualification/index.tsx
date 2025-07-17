import React, { useEffect, useContext, useMemo } from "react";
import { useFormContext } from "react-hook-form";
import { Grid } from "@mui/material";
import Select from "@ui-mui/select";
import Checkbox from "@ui-mui/checkbox";
import { FormContext } from "@context/forms.context";
import { AdditionalQualificationFormData, ControlledValues, procedureOptions } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const AdditionalQualification: React.FC = () => {
    const {
        register,
        setValue,
        setError,
        clearErrors,
        control,
        formState: { errors, isSubmitted },
    } = useFormContext<AdditionalQualificationFormData>();

    const { state, dispatch } = useContext(FormContext);

    // Use useMemo to prevent unnecessary re-renders
    const additionalQualificationOption = useMemo(() => {
        return (
            state?.controlledValues?.additionalQualificationOption || {
                emdr: false,
                childAndAdolescentPsychotherapy: false,
                groupPsychotherapy: false,
                pmrAutogenicTrainingAndHypnosis: false,
            }
        );
    }, [state?.controlledValues?.additionalQualificationOption]);

    // Sync context state with react-hook-form and update controlled values
    useEffect(() => {
        // Check if at least one option is selected
        const isAnyChecked = Object.values(additionalQualificationOption).some((checked) => checked);
        if (!isAnyChecked) {
            setError("additionalQualificationOption", {
                type: "manual",
                message: "Mindestens eine Option muss ausgewählt werden."
            });
        } else {
            clearErrors("additionalQualificationOption");
        }
    }, [clearErrors, setError, additionalQualificationOption]);

    // Handle checkbox changes and update both local state and context
    const handleCheckboxChange = (name: keyof typeof additionalQualificationOption) => (event: React.ChangeEvent<HTMLInputElement>) => {
        const updatedOptions = {
            ...additionalQualificationOption,
            [name]: event.target.checked,
        };
        dispatch({
            type: "CONTROLLED_VALUES",
            payload: {
                controlledValues: {
                    ...state?.controlledValues,
                    additionalQualificationOption: updatedOptions,
                } as ControlledValues,
            },
        });
    };

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <Select
                        name="procedure"
                        label="Verfahren*"
                        options={procedureOptions}
                        value={state?.controlledValues?.procedure || ""}
                        required={true}
                        errorObject={errors?.procedure}
                        focusColor={themeColors.PrimaryColor}
                        register={register}
                        control={control}
                        setValue={setValue}
                        dispatch={dispatch}
                        state={state}
                        controlledValuesKey="procedure"
                        className="pedding-0"
                        sx={{ pl: 1, pr: 1 }}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[1, 1, 2]} sx={{ pl: 1, pr: 1, mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 1.5, xl: 1.5 }}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                EMDR
                            </span>
                        }
                        checked={state?.controlledValues?.additionalQualificationOption?.emdr || false}
                        {...register("additionalQualificationOption.emdr")}
                        onChange={handleCheckboxChange("emdr")}
                        sx={{ pl: [0.5, 0.5, 1.5] }}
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
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 4.5, xl: 4.5 }}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                Kinder- und Jugendlichenpsychotherapie
                            </span>
                        }
                        checked={state?.controlledValues?.additionalQualificationOption?.childAndAdolescentPsychotherapy || false}
                        {...register("additionalQualificationOption.childAndAdolescentPsychotherapy")}
                        onChange={handleCheckboxChange("childAndAdolescentPsychotherapy")}
                        sx={{ pl: [0.5, 0.5, 1.5] }}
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
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 3.2, xl: 3.2 }}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                Psychotherapie in Gruppen
                            </span>
                        }
                        checked={state?.controlledValues?.additionalQualificationOption?.groupPsychotherapy || false}
                        {...register("additionalQualificationOption.groupPsychotherapy")}
                        onChange={handleCheckboxChange("groupPsychotherapy")}
                        sx={{ pl: [0.5, 0.5, 1.5] }}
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
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 2.8, xl: 2.8 }}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                PMR, AT und Hypnose
                            </span>
                        }
                        checked={state?.controlledValues?.additionalQualificationOption?.pmrAutogenicTrainingAndHypnosis || false}
                        {...register("additionalQualificationOption.pmrAutogenicTrainingAndHypnosis")}
                        onChange={handleCheckboxChange("pmrAutogenicTrainingAndHypnosis")}
                        sx={{ pl: [0.5, 0.5, 1.5] }}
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
                </Grid>
            </Grid>
            {/* Show error only after submission */}
            {isSubmitted && errors?.additionalQualificationOption && (
                <span className="validationErr ml-2">
                    {errors.additionalQualificationOption.message}
                </span>
            )}
        </>
    );
};

export default AdditionalQualification; 