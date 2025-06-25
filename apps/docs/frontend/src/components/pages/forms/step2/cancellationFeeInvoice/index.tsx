import { Grid, MenuItem, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import { useContext } from "react";
import { FormContext } from "@context/forms.context";
import DatePicker from "@ui-mui/datePicker";
import { useFormContext } from "react-hook-form";
import { CancellationFeeInvoiceData, ControlledValues } from "@app-types/forms";
import Client from "./client";
import { themeColors } from "@constants/colorCodes";

const CancellationFeeInvoice: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<CancellationFeeInvoiceData>();

    return (
        <>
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
                        Angaben der Therapeut:in
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Vorname*"
                        variant="outlined"
                        errorObject={errors?.therapistFirstName}
                        {...register("therapistFirstName", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Nachname*"
                        variant="outlined"
                        errorObject={errors?.therapistLastName}
                        {...register("therapistLastName", { required: "Dieses Feld ist ein Pflichtfeld" })}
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
                        Angaben zur Behandlung
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Art*"
                        variant="outlined"
                        select={true}
                        SelectProps={{
                            native: false,
                            renderValue: (selected) => selected as string,
                        }}
                        value={state?.controlledValues?.type ? state?.controlledValues?.type : ""}
                        onChange={(e) => {
                            const value = e?.target?.value as string;
                            setValue("type", value, {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        type: value,
                                    } as ControlledValues,
                                },
                            });
                        }}
                        errorObject={errors?.type}
                    >
                        <MenuItem value="Probatorik">Probatorik</MenuItem>
                        <MenuItem value="Therapie">Therapie</MenuItem>
                    </TextField>
                </Grid>
                <DatePicker
                    name="cancellationTreatmentDate"
                    control={control}
                    errors={errors}
                    label="Ausfalls-/Behandlungsdatum*"
                    required={true}
                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    sx={{ pr: 1 }}
                    onChange={(newValue) => {
                        if (newValue) {
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        cancellationTreatmentDate: newValue.toDate(),
                                    } as ControlledValues,
                                },
                            });
                        }
                    }}
                />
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
                        Angaben der Klient:in
                    </Typography>
                </Grid>
            </Grid>
            <Client />
        </>
    );
};

export default CancellationFeeInvoice; 