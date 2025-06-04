import React from "react";
import { Grid } from "@mui/material";
import { useFormContext } from "react-hook-form";
import DatePicker from "@ui-mui/datePicker";
import TextField from "@ui-mui/textField";
import { IntermediateExamCertificateFormData } from "../../../../../types/forms";

const IntermediateExamCertificate: React.FC = () => {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<IntermediateExamCertificateFormData>();

    return (
        <Grid container spacing={[4, 4, 2]} sx={{ mt: [0, 0, 2] }}>
            <DatePicker
                name="birthDate"
                control={control}
                errors={errors}
                label="Geburtsdatum*"
                required={true}
                gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
            />
            <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                <TextField
                    className="pedding-0"
                    sx={{ pr: 1 }}
                    type="text"
                    label="Geburtsort*"
                    variant="outlined"
                    focusColor="#005859"
                    errorObject={errors?.birthPlace}
                    {...register("birthPlace", { required: "Dieses Feld ist ein Pflichtfeld" })}
                />
            </Grid>
        </Grid>
    );
};

export default IntermediateExamCertificate; 