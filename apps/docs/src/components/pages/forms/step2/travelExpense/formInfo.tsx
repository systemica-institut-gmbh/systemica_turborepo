import React, { useContext } from "react";
import { FormContext } from "../../../../../context/forms.context";
import { Controller, useFormContext } from "react-hook-form";
import { Button, Grid, MenuItem, Typography } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import DateTimePicker from "@ui-mui/dateTimePicker";
import TextField from "@ui-mui/textField";
import { Ubernachtungspauschale, Verpflegungsmeh24h, Verpflegungsmeh8h } from "../../../../../components/constants";
import { ControlledValues } from "../../../../../types/forms";

interface FormInfoData {
    start: Dayjs | null; // Beginn
    end: Dayjs | null; // Ende
    travelType: "Inland" | "Ausland" | ""; // Reisetyp
    increasedMealAllowance: boolean; // ErhoehterVerpflegungsaufwand
    multiplier: string; // Multiplikator
    mealAllowance24h: string; // Verpflegungsmeh24h
    mealAllowance8h: string; // Verpflegungsmeh8h
    overnightAllowance: string; // Übernachtungspauschale
    destinations: string; // Reiseziele
    purpose: string; // Anlass
}

const FormInfo: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        getValues,
        watch,
        formState: { errors },
    } = useFormContext<FormInfoData>();

    // Watch values for controlled inputs
    const watchedValues = watch(['multiplier', 'mealAllowance24h', 'mealAllowance8h', 'overnightAllowance', 'destinations', 'purpose']);
    const [multiplier, mealAllowance24h, mealAllowance8h, overnightAllowance, destinations, purpose] = watchedValues;

    const validateStartDate = (startDate: Dayjs | null) => {
        const endDate = getValues("end"); // end
        if (!startDate || !dayjs(startDate).isValid()) {
            return "Ungültiges Beginn";
        }
        if (endDate && dayjs(startDate).isAfter(dayjs(endDate))) {
            return "Beginn muss vor dem Ende liegen";
        }
        return true;
    };

    const validateEndDate = (endDate: Dayjs | null) => {
        const startDate = getValues("start"); // start
        if (!endDate || !dayjs(endDate).isValid()) {
            return "Ungültiges Ende";
        }
        if (startDate && dayjs(endDate).isBefore(dayjs(startDate))) {
            return "Ende muss nach dem Beginn liegen";
        }
        return true;
    };

    const updateMealAllowance = () => { // updateVerpflegungsmehraufwand
        const startDate = getValues("start") ? dayjs(getValues("start")) : null; // Get from start field
        const endDate = getValues("end") ? dayjs(getValues("end")) : null; // Get from end field

        if (startDate && endDate) {
            const dayDifference = endDate.diff(startDate, "day") + 1;

            const updateData = [];
            for (let i = 0; i < dayDifference; i++) {
                updateData.push({
                    mealDate: startDate.add(i, "day").format("DD.MM.YYYY"), // verpflegungdatum
                    breakfast: null, // Frühstück
                    lunch: null, // Mittagessen
                    dinner: null, // Abendessen
                });
            }

            dispatch({
                type: "UPDATE_TRAVEL_EXPENSE", // UPDATE_REISEKOSTEN
                payload: {
                    travelExpense: { // Reisekosten
                        ...state?.travelExpense,
                        mealAllowance: updateData, // Verpflegungsmehraufwand
                    },
                },
            });
        }
    };

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <Controller
                        name="start"
                        control={control}
                        rules={{
                            required: "Dieses Feld ist ein Pflichtfeld",
                            validate: validateStartDate,
                        }}
                        render={({ field }) => (
                            <DateTimePicker
                                {...field}
                                className="padding-0"
                                sx={{
                                    pl: [0, 0, 0, 1],
                                    width: "100%",
                                }}
                                onChange={(date: Dayjs | null) => {
                                    field.onChange(date);
                                    dispatch({
                                        type: "CONTROLLED_VALUES",
                                        payload: {
                                            controlledValues: {
                                                ...state?.controlledValues,
                                                start: date ? date : null,
                                            } as ControlledValues,
                                        },
                                    });
                                    updateMealAllowance();
                                }}
                                value={field.value ? dayjs(field.value) : null}
                                label="Beginn"
                                format="DD.MM.YYYY HH:mm"
                                ampm={false}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        error={!!errors?.start}
                                        helperText={errors?.start?.message}
                                    />
                                )}
                            />
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <Controller
                        name="end"
                        control={control}
                        rules={{
                            required: "Dieses Feld ist ein Pflichtfeld",
                            validate: validateEndDate,
                        }}
                        render={({ field }) => (
                            <DateTimePicker
                                {...field}
                                className="padding-0"
                                sx={{ pr: [0, 0, 0, 1], width: "100%" }}
                                onChange={(date: Dayjs | null) => {
                                    field.onChange(date);
                                    dispatch({
                                        type: "CONTROLLED_VALUES",
                                        payload: {
                                            controlledValues: {
                                                ...state?.controlledValues,
                                                end: date ? date : null, // Store as end in controlledValues
                                            } as ControlledValues,
                                        },
                                    });
                                    updateMealAllowance();
                                }}
                                value={field.value ? dayjs(field.value) : null}
                                label="Ende"
                                format="DD.MM.YYYY HH:mm"
                                ampm={false}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        error={!!errors?.end}
                                        helperText={errors?.end?.message}
                                    />
                                )}
                            />
                        )}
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
                        label="Reisetyp*"
                        variant="outlined"
                        select
                        value={state?.controlledValues?.travelType || ""}
                        errorObject={errors?.travelType}
                        {...register("travelType", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        onChange={(e) => {
                            setValue("travelType", e?.target?.value as "Inland" | "Ausland", {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        travelType: e?.target?.value, // Reisetyp
                                    } as ControlledValues,
                                },
                            });
                            if (e?.target?.value === "Inland") {
                                setValue("mealAllowance24h", Verpflegungsmeh24h.toString(), {
                                    shouldValidate: true,
                                });
                                setValue("mealAllowance8h", Verpflegungsmeh8h.toString(), {
                                    shouldValidate: true,
                                });
                                setValue("overnightAllowance", Ubernachtungspauschale.toString(), {
                                    shouldValidate: true,
                                });
                            } else {
                                setValue("mealAllowance24h", "");
                                setValue("mealAllowance8h", "");
                                setValue("overnightAllowance", "");
                            }
                        }}>
                        <MenuItem value="Inland">Inland</MenuItem>
                        <MenuItem value="Ausland">Ausland</MenuItem>
                    </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Erhöhter Verpflegungsaufwand*"
                        variant="outlined"
                        select
                        value={String(state?.controlledValues?.increasedMealAllowance || false)}
                        {...register("increasedMealAllowance", { required: false })}
                        onChange={(e) => {
                            const newValue = e.target.value === "true";
                            setValue("increasedMealAllowance", newValue, {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        increasedMealAllowance: newValue, // ErhoehterVerpflegungsaufwand
                                    } as ControlledValues,
                                },
                            });
                        }}>
                        <MenuItem value="true">Ja</MenuItem>
                        <MenuItem value="false">Nein</MenuItem>
                    </TextField>
                </Grid>
            </Grid>

            {getValues("travelType") && getValues("travelType") === "Ausland" && (
                <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                    <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                        <Typography
                            className="pedding-0"
                            sx={{
                                pl: 1,
                                pr: 1,
                                fontWeight: 400,
                                fontSize: 18,
                                color: "#6F7680",
                                fontFamily: "Inter",
                                fontStyle: "normal",
                                lineHeight: 1.6,
                            }}>
                            Bitte beim Bundesfinanzministerium nach der aktuellen Steuerlichen Behandlung von Reisekosten und Reisekostenvergütungen bei betrieblich und
                            beruflich veranlassten Auslandsreisen die geltenden Pauschalbeträge für Verpflegungsmehraufwendungen und Übernachtungspauschalen ermitteln.
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                        <Button
                            type="button"
                            sx={{
                                "ml": 1,
                                "mr": 1,
                                "&:hover": {
                                    background: "#005859",
                                },
                                "background": "#005859",
                                "borderRadius": 28,
                                "color": "#fff",
                                "width": 131,
                                "height": 42,
                                "pl": 2,
                                "pr": 2,
                            }}
                            onClick={() => {
                                window.open(
                                    "https://www.google.com/search?q=Bundesfinanzministerium+Steuerlichen+Behandlung+von+Reisekosten+und+Reisekostenverg%C3%BCtungen+bei+betrieblich+und+beruflich+veranlassten+Auslandsreisen",
                                    "_blank"
                                );
                            }}>
                            Jetzt ermitteln
                        </Button>
                    </Grid>
                </Grid>
            )}

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                {state?.controlledValues?.increasedMealAllowance && (
                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                        <TextField
                            className="pedding-0"
                            sx={{ pl: 1 }}
                            fullWidth
                            type="number"
                            focusColor="#005859"
                            label="Multiplikator*"
                            variant="outlined"
                            slotProps={{
                                htmlInput: { step: "0.01" },
                                inputLabel: {
                                    shrink: !!multiplier
                                }
                            }}
                            value={multiplier || ""}
                            errorObject={errors?.multiplier}
                            {...register("multiplier", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        />
                    </Grid>
                )}
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: state?.controlledValues?.increasedMealAllowance ? 0 : 1, pr: state?.controlledValues?.increasedMealAllowance ? 1 : 0 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Verpflegungsmehraufwandspauschale 24h (einfach)*"
                        variant="outlined"
                        slotProps={{
                            htmlInput: { step: "0.01" },
                            inputLabel: {
                                shrink: !!mealAllowance24h
                            }
                        }}
                        value={mealAllowance24h || ""}
                        errorObject={errors?.mealAllowance24h}
                        {...register("mealAllowance24h", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ mt: state?.controlledValues?.increasedMealAllowance ? 2 : 0 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: state?.controlledValues?.increasedMealAllowance ? 1 : 0, pr: state?.controlledValues?.increasedMealAllowance ? 0 : 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Verpflegungsmehraufwandspauschale 8h (einfach)*"
                        variant="outlined"
                        slotProps={{
                            htmlInput: { step: "0.01" },
                            inputLabel: {
                                shrink: !!mealAllowance8h
                            }
                        }}
                        value={mealAllowance8h || ""}
                        errorObject={errors?.mealAllowance8h}
                        {...register("mealAllowance8h", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ mt: 2 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: state?.controlledValues?.increasedMealAllowance ? 0 : 1, pr: state?.controlledValues?.increasedMealAllowance ? 1 : 0 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Übernachtungspauschale*"
                        variant="outlined"
                        slotProps={{
                            htmlInput: { step: "0.01" },
                            inputLabel: {
                                shrink: !!overnightAllowance
                            }
                        }}
                        value={overnightAllowance || ""}
                        errorObject={errors?.overnightAllowance}
                        {...register("overnightAllowance", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ mt: 2 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: state?.controlledValues?.increasedMealAllowance ? 1 : 0, pr: state?.controlledValues?.increasedMealAllowance ? 0 : 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Reiseziele*"
                        variant="outlined"
                        slotProps={{
                            inputLabel: {
                                shrink: !!destinations
                            }
                        }}
                        value={destinations || ""}
                        errorObject={errors?.destinations}
                        {...register("destinations", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ mt: 2 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: state?.controlledValues?.increasedMealAllowance ? 0 : 1, pr: state?.controlledValues?.increasedMealAllowance ? 1 : 0 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Anlass*"
                        variant="outlined"
                        slotProps={{
                            inputLabel: {
                                shrink: !!purpose
                            }
                        }}
                        value={purpose || ""}
                        errorObject={errors?.purpose}
                        {...register("purpose", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default FormInfo; 