import React, { useContext } from "react";
import { Grid } from "@mui/material";
import { useFormContext } from "react-hook-form";
import { FormContext } from "@context/forms.context";
import Select from "@ui-mui/select";
import DatePicker from "@ui-mui/datePicker";
import { ContinuingEducationCertificateFormData, ControlledValues, addressOptions, specialistOptions } from "@app-types/forms";
import { Dayjs } from "dayjs";
import { formatToDayjs } from "@utils/formatToDayjs";
import { themeColors } from "@constants/colorCodes";

const ContinuingEducationCertificate: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<ContinuingEducationCertificateFormData>();

    const handleChange = (field: keyof ContinuingEducationCertificateFormData, value: Dayjs | null) => {
        const dateValue = value ? value.toDate() : null;
        dispatch({
            type: "CONTROLLED_VALUES",
            payload: {
                controlledValues: {
                    ...state?.controlledValues,
                    [field]: dateValue,
                } as ControlledValues,
            },
        });
    };

    return (
        <>
            {/* Address/Greeting Select */}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <Select
                        name="address"
                        label="Ansprache (Sehr geehrte/ Sehr geehrter)*"
                        options={addressOptions}
                        value={state?.controlledValues?.address || ""}
                        required={true}
                        errorObject={errors?.address}
                        focusColor={themeColors.PrimaryColor}
                        register={register}
                        control={control}
                        setValue={setValue}
                        dispatch={dispatch}
                        state={state}
                        controlledValuesKey="address"
                    />
                </Grid>

                {/* Specialist Psychotherapist Select */}
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <Select
                        name="specialistPsychotherapist"
                        label="Fachpsychotherapeut:in für*"
                        options={specialistOptions}
                        value={state?.controlledValues?.specialistPsychotherapist || ""}
                        required={true}
                        errorObject={errors?.specialistPsychotherapist}
                        focusColor={themeColors.PrimaryColor}
                        register={register}
                        control={control}
                        setValue={setValue}
                        dispatch={dispatch}
                        state={state}
                        controlledValuesKey="specialistPsychotherapist"
                        sx={{ pr: 1 }}
                    />
                </Grid>
            </Grid>

            {/* Start Date and End Date */}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <DatePicker
                    name="startDate"
                    control={control}
                    errors={errors}
                    label="Startdatum/ Beginn deiner Weiterbildung*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    onChange={(date: Dayjs | null) => handleChange("startDate", date)}
                />
                <DatePicker
                    name="endDate"
                    control={control}
                    errors={errors}
                    label="Enddatum/ voraussichtliches Ende deiner Weiterbildung*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    sx={{ pr: 1, width: '100%' }}
                    minDate={formatToDayjs(state?.controlledValues?.startDate) ?? undefined}
                    onChange={(date: Dayjs | null) => handleChange("endDate", date)}
                />
            </Grid>
        </>
    );
};

export default ContinuingEducationCertificate; 