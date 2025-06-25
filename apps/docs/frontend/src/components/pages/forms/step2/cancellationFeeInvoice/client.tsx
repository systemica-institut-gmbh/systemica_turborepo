import { Grid } from "@mui/material";
import TextField from "@ui-mui/textField";
import { useFormContext } from "react-hook-form";
import { CancellationFeeInvoiceData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const Client: React.FC = () => {
    const {
        register,
        setValue,
        formState: { errors },
    } = useFormContext<CancellationFeeInvoiceData>();

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Titel"
                        variant="outlined"
                        {...register("title")}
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
                        focusColor={themeColors.PrimaryColor}
                        label="Vorname*"
                        variant="outlined"
                        errorObject={errors?.clientFirstName}
                        {...register("clientFirstName", { required: "Dieses Feld ist ein Pflichtfeld" })}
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
                        errorObject={errors?.clientLastName}
                        {...register("clientLastName", { required: "Dieses Feld ist ein Pflichtfeld" })}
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
                        focusColor={themeColors.PrimaryColor}
                        label="Strasse und Hausnummer*"
                        variant="outlined"
                        errorObject={errors?.streetAndHouseNumber}
                        {...register("streetAndHouseNumber", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="number"
                        focusColor={themeColors.PrimaryColor}
                        label="Postleitzahl*"
                        variant="outlined"
                        errorObject={errors?.postalCode}
                        {...register("postalCode", {
                            required: "Dieses Feld ist ein Pflichtfeld",
                            onChange: (e) => {
                                const value = e.target.value;
                                setValue("postalCode", value.slice(0, 5), {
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
                        focusColor={themeColors.PrimaryColor}
                        label="Ort*"
                        variant="outlined"
                        errorObject={errors?.city}
                        {...register("city", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Email*"
                        variant="outlined"
                        errorObject={errors?.email}
                        {...register("email", {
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

export default Client; 