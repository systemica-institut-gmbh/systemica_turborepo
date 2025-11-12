import { Grid, Typography } from "@mui/material";
import { ChangeEvent, useContext } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { FormContext } from "@context/forms.context";
import TextField from "@ui-mui/textField";
import Select from "@ui-mui/select";
import DatePicker from "@ui-mui/datePicker";
import { Dayjs } from "dayjs";
import { ControlledValues, Step2Data } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const PersonalInformation = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        setValue,
        control,
        formState: { errors },
    } = useFormContext<Step2Data>();

    const formatIban = (iban: string) => {
        if (iban) {
            let formattedIban = iban.replace(/\s/g, "");
            formattedIban = formattedIban.toUpperCase().replace(/[^A-Z0-9]/g, "");
            const limit = formattedIban.replace(/\s/g, "").length;
            if (limit <= 22) {
                // If the limit is not exceeded, format the IBAN with spaces every 4 characters
                return formattedIban.match(/.{1,4}/g)?.join(" ");
            } else {
                // If the limit is exceeded, truncate the string to 22 characters before formatting
                formattedIban = formattedIban.slice(0, 22);
                return formattedIban.match(/.{1,4}/g)?.join(" ");
            }
        } else {
            return "";
        }
    };

    const handleIbanChange = (e: ChangeEvent<HTMLInputElement>) => {
        const previousValue = state?.controlledValues?.iban ?? "";
        const sanitizedValue = e.target.value.replace(/\s/g, "").toUpperCase().replace(/[^A-Z0-9]/g, "");

        if (!sanitizedValue) {
            setValue("iban", "", { shouldValidate: true });
            dispatch({
                type: "CONTROLLED_VALUES",
                payload: {
                    controlledValues: {
                        ...state?.controlledValues,
                        iban: "",
                    } as ControlledValues,
                },
            });
            return "";
        }

        if (sanitizedValue.length > 22) {
            return previousValue ?? "";
        }

        const formattedValue = sanitizedValue.match(/.{1,4}/g)?.join(" ") || "";
        setValue("iban", formattedValue, { shouldValidate: true });
        dispatch({
            type: "CONTROLLED_VALUES",
            payload: {
                controlledValues: {
                    ...state?.controlledValues,
                    iban: formattedValue,
                } as ControlledValues,
            },
        });

        return formattedValue;
    };

    const handleChange = (field: keyof Step2Data, value: Dayjs | null) => {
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


    // Options for salutation select
    const salutationOptions = [
        { value: "Herr", label: "männlich" },
        { value: "Frau", label: "weiblich" },
        { value: " ", label: "divers" },
    ];

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}>
                        Persönliche Angaben
                    </Typography>
                </Grid>
            </Grid>
            {state?.step1 !== 8 && (
                <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                    {state?.step1 !== 7 && (
                        <Grid size={{ xs: 12, sm: 12, md: 3, xl: 3 }}>
                            <Select
                                name="salutation"
                                label="Anrede*"
                                options={salutationOptions}
                                value={state?.controlledValues?.salutation || ""}
                                required={true}
                                errorObject={errors?.salutation}
                                focusColor={themeColors.PrimaryColor}
                                register={register}
                                control={control}
                                setValue={setValue}
                                dispatch={dispatch}
                                state={state}
                                controlledValuesKey="salutation"
                            />
                        </Grid>
                    )}
                    <Grid size={{ xs: 12, sm: 12, md: state?.step1 !== 7 ? 3 : 6, xl: state?.step1 !== 7 ? 3 : 6 }}>
                        <TextField
                            sx={{ pl: state?.step1 === 7 ? 1 : 0 }}
                            className="pedding-0"
                            type="text"
                            label="Titel"
                            variant="outlined"
                            focusColor={themeColors.PrimaryColor}
                            {...register("title")}
                        />
                    </Grid>
                </Grid>
            )}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        type="text"
                        label="Vorname*"
                        variant="outlined"
                        focusColor={themeColors.PrimaryColor}
                        errorObject={errors?.firstName}
                        {...register("firstName", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        type="text"
                        label="Nachname*"
                        variant="outlined"
                        focusColor={themeColors.PrimaryColor}
                        errorObject={errors?.lastName}
                        {...register("lastName", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
            </Grid>
            {(state?.step1 !== 8 && state?.step1 !== 12) && (
                <>
                    <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                className="pedding-0"
                                sx={{ pl: 1 }}
                                type="text"
                                label="Strasse und Hausnummer*"
                                variant="outlined"
                                focusColor={themeColors.PrimaryColor}
                                errorObject={errors?.streetAndHouseNumber}
                                {...register("streetAndHouseNumber", { required: "Dieses Feld ist ein Pflichtfeld" })}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                className="pedding-0"
                                sx={{ pr: 1 }}
                                type="number"
                                label="PLZ*"
                                variant="outlined"
                                focusColor={themeColors.PrimaryColor}
                                errorObject={errors?.postalCode}
                                {...register("postalCode", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                })}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setValue("postalCode", value.slice(0, 5), {
                                        shouldValidate: true,
                                    });
                                }}
                            />
                        </Grid>
                    </Grid>
                    <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                className="pedding-0"
                                sx={{ pl: 1 }}
                                type="text"
                                label="Ort*"
                                variant="outlined"
                                focusColor={themeColors.PrimaryColor}
                                errorObject={errors?.city}
                                {...register("city", { required: "Dieses Feld ist ein Pflichtfeld" })}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                className="pedding-0"
                                sx={{ pr: 1 }}
                                type="text"
                                label="Land"
                                variant="outlined"
                                focusColor={themeColors.PrimaryColor}
                                {...register("country")}
                            />
                        </Grid>
                    </Grid>

                    {(state?.step1 === 5 || state?.step1 === 9) &&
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
                    }
                </>
            )}

            {state?.step1 === 8 && (
                <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                        <Controller
                            name="iban"
                            control={control}
                            rules={{
                                required: "Dieses Feld ist ein Pflichtfeld",
                                validate: (value) => {
                                    const normalizedValue = (value || "").replace(/\s/g, "");
                                    if (!normalizedValue) {
                                        return "Dieses Feld ist ein Pflichtfeld";
                                    }
                                    if (!/^DE\d{20}$/.test(normalizedValue)) {
                                        return "Bitte geben Sie eine gültige IBAN ein.";
                                    }
                                    return true;
                                },
                            }}
                            render={({ field }) => (
                                <TextField
                                    sx={{ pl: [0, 0, 1, 1] }}
                                    type="text"
                                    id="IBAN"
                                    label="IBAN*"
                                    variant="outlined"
                                    focusColor={themeColors.PrimaryColor}
                                    value={formatIban(field.value ?? state?.controlledValues?.iban ?? "") ?? ""}
                                    ref={field.ref}
                                    errorObject={errors?.iban}
                                    onChange={(e) => {
                                        const formattedValue = handleIbanChange(e as ChangeEvent<HTMLInputElement>);
                                        field.onChange(formattedValue);
                                    }}
                                />
                            )}
                        />
                    </Grid>
                </Grid>
            )}
        </>
    );
};

export default PersonalInformation;