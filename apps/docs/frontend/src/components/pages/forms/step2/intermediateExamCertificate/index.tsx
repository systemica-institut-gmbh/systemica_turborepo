import React, { useContext } from "react";
import { Grid } from "@mui/material";
import { useFormContext } from "react-hook-form";
import DatePicker from "@ui-mui/datePicker";
import TextField from "@ui-mui/textField";
import { ControlledValues, IntermediateExamCertificateFormData } from "@app-types/forms";
import { Dayjs } from "dayjs";
import { FormContext } from "@context/forms.context";
import { themeColors } from "@constants/colorCodes";

const IntermediateExamCertificate: React.FC = () => {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<IntermediateExamCertificateFormData>();
    const { state, dispatch } = useContext(FormContext);

    const handleChange = (field: keyof IntermediateExamCertificateFormData, value: Dayjs | null) => {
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
        <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
            <DatePicker
                name="birthDate"
                control={control}
                errors={errors}
                label="Geburtsdatum*"
                required={true}
                gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                onChange={(date: Dayjs | null) => handleChange("birthDate", date)}
            />
            <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                <TextField
                    className="pedding-0"
                    sx={{ pr: 1 }}
                    type="text"
                    label="Geburtsort*"
                    variant="outlined"
                    focusColor={themeColors.PrimaryColor}
                    errorObject={errors?.birthPlace}
                    {...register("birthPlace", { required: "Dieses Feld ist ein Pflichtfeld" })}
                />
            </Grid>
        </Grid>
    );
};

export default IntermediateExamCertificate; 