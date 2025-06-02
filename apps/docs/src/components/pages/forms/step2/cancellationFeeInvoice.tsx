import { Grid, MenuItem, Typography } from "@mui/material";
import { TextField } from "@ui-mui/textField";
import { useContext } from "react";
import { FormContext } from "../../../../context/forms.context";
import DatePicker from "@ui-mui/datePicker";
import { useFormContext } from "react-hook-form";

interface CancellationFeeInvoiceFormData {
    TherapistFirstName: string;
    TherapistLastName: string;
    Type: string;
    CancellationTreatmentDate: Date | null;
    Title?: string;
    ClientFirstName: string;
    ClientLastName: string;
    StreetAndHouseNumber: string;
    PostalCode: string;
    City: string;
    Email: string;
}

const CancellationFeeInvoice: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<CancellationFeeInvoiceFormData>();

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
                        focusColor="#005859"
                        label="Vorname*"
                        variant="outlined"
                        errorObject={errors?.TherapistFirstName}
                        {...register("TherapistFirstName", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Nachname*"
                        variant="outlined"
                        errorObject={errors?.TherapistLastName}
                        {...register("TherapistLastName", { required: "Dieses Feld ist ein Pflichtfeld" })}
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
                        focusColor="#005859"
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
                            setValue("Type", value, {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        type: value,
                                    } as any,
                                },
                            });
                        }}
                        errorObject={errors?.Type}
                    >
                        <MenuItem value="Probatorik">Probatorik</MenuItem>
                        <MenuItem value="Therapie">Therapie</MenuItem>
                    </TextField>
                </Grid>
                <DatePicker
                    name="CancellationTreatmentDate"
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
                                    } as any,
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

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Titel"
                        variant="outlined"
                        {...register("Title")}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Vorname*"
                        variant="outlined"
                        errorObject={errors?.ClientFirstName}
                        {...register("ClientFirstName", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Nachname*"
                        variant="outlined"
                        errorObject={errors?.ClientLastName}
                        {...register("ClientLastName", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Strasse und Hausnummer*"
                        variant="outlined"
                        errorObject={errors?.StreetAndHouseNumber}
                        {...register("StreetAndHouseNumber", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Postleitzahl*"
                        variant="outlined"
                        errorObject={errors?.PostalCode}
                        {...register("PostalCode", {
                            required: "Dieses Feld ist ein Pflichtfeld",
                            onChange: (e) => {
                                const value = e.target.value;
                                setValue("PostalCode", value.slice(0, 5), {
                                    shouldValidate: true,
                                });
                            }
                        })}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Ort*"
                        variant="outlined"
                        errorObject={errors?.City}
                        {...register("City", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Email*"
                        variant="outlined"
                        errorObject={errors?.Email}
                        {...register("Email", {
                            required: "Dieses Feld ist ein Pflichtfeld",
                            pattern: {
                                value:
                                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                                message: "Emailadresse ist erforderlich",
                            },
                            maxLength: 50,
                        })}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default CancellationFeeInvoice; 