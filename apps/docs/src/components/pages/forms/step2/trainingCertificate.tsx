import { Grid } from "@mui/material";
import { useContext } from "react";
import { useFormContext } from "react-hook-form";
import { FormContext } from "../../../../context/forms.context";
import { Select } from "@ui-mui/select";
import DatePicker from "@ui-mui/datePicker";

const TrainingCertificate = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        setValue,
        control,
        formState: { errors },
    } = useFormContext();

    // Options for address/greeting select
    const addressOptions = [
        { value: "Hallo", label: "Hallo" },
        { value: "Liebe/ Lieber", label: "Liebe/ Lieber" },
        { value: "Sehr geehrte/ Sehr geehrter", label: "Sehr geehrte/ Sehr geehrter" },
    ];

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
            </Grid>

            {/* Start Date and End Date */}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <DatePicker
                    name="startDate"
                    control={control}
                    errors={errors}
                    label="Startdatum/ Beginn deiner Ausbildung*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                />
                <DatePicker
                    name="endDate"
                    control={control}
                    errors={errors}
                    label="Enddatum/ voraussichtliches Ende deiner Ausbildung*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    sx={{ pr: 1, width: '100%' }}
                />
            </Grid>
        </>
    );
};

export default TrainingCertificate; 