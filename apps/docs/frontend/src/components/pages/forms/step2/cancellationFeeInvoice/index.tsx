import { Grid, MenuItem, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import { useContext, useEffect } from "react";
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
        watch,
        formState: { errors },
    } = useFormContext<CancellationFeeInvoiceData>();

    const amount = watch("amount");
    const vatAmount = watch("vatAmount");
    const invoiceAmount = watch("invoiceAmount");

    useEffect(() => {
        if (amount && vatAmount) {
            const vatPercentage = parseFloat(vatAmount.toString()) / 100;
            const vatValue = parseFloat(amount.toString()) * vatPercentage;
            const totalAmount = parseFloat(amount.toString()) + vatValue;
            setValue("invoiceAmount", parseFloat(totalAmount.toFixed(2).toString()));
        }
    }, [amount, vatAmount, setValue]);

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
                        }}
                    >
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
                        }}
                    >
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
                        label="Rechnungssteller*"
                        variant="outlined"
                        select={true}
                        slotProps={{
                            select: {
                                native: false,
                                renderValue: (selected) => selected as string,
                            },
                        }}
                        value={state?.controlledValues?.biller ? state?.controlledValues?.biller : "Systemica"}
                        onChange={(e) => {
                            const value = e?.target?.value as string;
                            setValue("biller", value, {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        biller: value,
                                        type: value === "RotterKollegen" ? "Selbstdefiniert" : "",
                                    } as ControlledValues,
                                },
                            });
                        }}
                        errorObject={errors?.biller}
                    >
                        <MenuItem value="Systemica">Systemica</MenuItem>
                        <MenuItem value="RotterKollegen">Rotter & Kollegen</MenuItem>
                    </TextField>
                </Grid>
                {state?.controlledValues?.biller === "RotterKollegen" && (
                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                        <DatePicker
                            name="cancellationTreatmentDate"
                            control={control}
                            errors={errors}
                            label="Ausfalls-/Behandlungsdatum*"
                            required={true}
                            gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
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
                )}
            </Grid>

            {state?.controlledValues?.biller !== "RotterKollegen" && (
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
                            value={state?.controlledValues?.type ? state?.controlledValues?.type : ""}
                            onChange={(e) => {
                                const value = e?.target?.value as string;
                                setValue("type", value, {
                                    shouldValidate: true,
                                });
                                // Reset amount and total when type changes
                                setValue("amount", null);
                                setValue("invoiceAmount", null);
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
                            slotProps={{
                                select: {
                                    native: false,
                                    renderValue: (selected) => selected as string,
                                },
                            }}
                            errorObject={errors?.type}
                        >
                            <MenuItem value="Probatorik">Probatorik</MenuItem>
                            <MenuItem value="Therapie">Therapie</MenuItem>
                            <MenuItem value="Selbstdefiniert">Selbstdefiniert</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                        <DatePicker
                            name="cancellationTreatmentDate"
                            control={control}
                            errors={errors}
                            label="Ausfalls-/Behandlungsdatum*"
                            required={true}
                            gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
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
                </Grid>
            )}

            {state?.controlledValues?.type === "Selbstdefiniert" && (
                <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                    <Grid size={{ xs: 12, sm: 12, md: 4, xl: 4 }}>
                        <TextField
                            className="pedding-0"
                            sx={{ pl: 1 }}
                            fullWidth
                            type="number"
                            focusColor={themeColors.PrimaryColor}
                            label="Nettobetrag*"
                            slotProps={{
                                htmlInput: { step: "0.01" },
                            }}
                            errorObject={errors?.amount}
                            {...register("amount", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 4, xl: 4 }}>
                        <TextField
                            className="pedding-0"
                            sx={{ pl: 1 }}
                            fullWidth
                            type="string"
                            focusColor={themeColors.PrimaryColor}
                            label="Mehrwertsteuerbetrag*"
                            slotProps={{
                                htmlInput: { step: "0.01", readOnly: true },
                                inputLabel: { shrink: true },
                            }}
                            defaultValue={"19%"}
                            errorObject={errors?.vatAmount}
                            {...register("vatAmount", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 4, xl: 4 }}>
                        <TextField
                            className="pedding-0"
                            sx={{ pl: 1 }}
                            fullWidth
                            type="string"
                            focusColor={themeColors.PrimaryColor}
                            label="Gesamtbetrag*"
                            slotProps={{
                                htmlInput: { step: "0.01", readOnly: true },
                                inputLabel: { shrink: invoiceAmount ? true : false },
                            }}
                            errorObject={errors?.invoiceAmount}
                            {...register("invoiceAmount", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        />
                    </Grid>
                </Grid>
            )}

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
                        }}
                    >
                        Angaben der Klient:in
                    </Typography>
                </Grid>
            </Grid>
            <Client />
        </>
    );
};

export default CancellationFeeInvoice;
