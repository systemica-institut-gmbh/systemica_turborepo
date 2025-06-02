import React, { useContext } from "react";
import { Grid } from "@mui/material";
import { useFormContext } from "react-hook-form";
import { FormContext } from "../../../../context/forms.context";
import { Select } from "@ui-mui/select";
import DatePicker from "@ui-mui/datePicker";

interface SelectOption {
    value: string;
    label: string;
}

// Options for address/greeting select
const addressOptions: SelectOption[] = [
    { value: "Hallo", label: "Hallo" },
    { value: "Liebe/ Lieber", label: "Liebe/ Lieber" },
    { value: "Sehr geehrte/ Sehr geehrter", label: "Sehr geehrte/ Sehr geehrter" },
];

// Options for specialist psychotherapist
const specialistOptions: SelectOption[] = [
    { value: "Erwachsene", label: "Erwachsene" },
    { value: "Kinder und Jugendliche", label: "Kinder und Jugendliche" },
    { value: "Neuropsychologische Psychotherapie", label: "Neuropsychologische Psychotherapie" },
];

interface FormData {
    address?: string;
    specialistPsychotherapist?: string;
    startDate?: Date;
    endDate?: Date;
}

const ContinuingEducationCertificate: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<FormData>();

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
                        focusColor="#005859"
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
                        focusColor="#005859"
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
                />
                <DatePicker
                    name="endDate"
                    control={control}
                    errors={errors}
                    label="Enddatum/ voraussichtliches Ende deiner Weiterbildung*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    sx={{ pr: 1, width: '100%' }}
                />
            </Grid>
        </>
    );
};

export default ContinuingEducationCertificate; 