import React, { useContext } from "react";
import { Grid, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import DatePicker from "@ui-mui/datePicker";
import { FormContext } from "@context/forms.context";
import { useFormContext } from "react-hook-form";
import { ExamCasesCertificateFormData } from "@app-types/forms";
import { Dayjs } from "dayjs";
import { themeColors } from "@constants/colorCodes";

const ExamCasesCertificate: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<ExamCasesCertificateFormData>();

    const handleChange = (field: keyof ExamCasesCertificateFormData, value: Dayjs | null) => {
        const dateValue = value ? value.toDate() : null;
        dispatch({
            type: "UPDATE_EXAM_CASES_CERTIFICATE",
            payload: {
                examCasesCertificate: {
                    ...state?.examCasesCertificate,
                    [field]: dateValue,
                },
            },
        });
    };

    const handleInputChange = (field: keyof ExamCasesCertificateFormData, value: string) => {
        setValue(field, value, { shouldValidate: true });

        dispatch({
            type: "UPDATE_EXAM_CASES_CERTIFICATE",
            payload: {
                examCasesCertificate: {
                    ...state?.examCasesCertificate,
                    [field]: value,
                },
            },
        });
    };

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <DatePicker
                    name="birthDate"
                    control={control}
                    errors={errors}
                    label="Geburtsdatum*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    className="pedding-0"
                    sx={{
                        pl: 1,
                        width: "100%",
                        '& .MuiInputLabel-root': {
                            transform: 'translate(14px, 16px) scale(1)',
                        },
                        '& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink': {
                            transform: 'translate(14px, -9px) scale(0.75)',
                        },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                legend: {
                                    maxWidth: '100%',
                                },
                            },
                        },
                    }}
                    onChange={(date: Dayjs | null) => handleChange("birthDate", date)}
                />
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        label="Geburtsort*"
                        variant="outlined"
                        focusColor={themeColors.PrimaryColor}
                        {...register("birthPlace", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        onChange={(e) => handleInputChange("birthPlace", e.target.value)}
                        errorObject={errors?.birthPlace}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={12}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 4,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}>
                        Angaben zur Abgabe
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <DatePicker
                    name="submissionDate"
                    control={control}
                    errors={errors}
                    label="Abgabedatum*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    className="pedding-0"
                    sx={{
                        pl: 1,
                        width: "100%",
                        '& .MuiInputLabel-root': {
                            transform: 'translate(14px, 16px) scale(1)',
                        },
                        '& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink': {
                            transform: 'translate(14px, -9px) scale(0.75)',
                        },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                legend: {
                                    maxWidth: '100%',
                                },
                            },
                        },
                    }}
                    onChange={(date: Dayjs | null) => handleChange("submissionDate", date)}
                />
            </Grid>
        </>
    );
};

export default ExamCasesCertificate; 