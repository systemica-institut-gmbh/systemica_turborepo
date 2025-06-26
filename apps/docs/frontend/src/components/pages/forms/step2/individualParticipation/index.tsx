import React, { useContext, useEffect } from "react";
import { FormContext } from "@context/forms.context";
import { Grid, IconButton } from "@mui/material";
import { Delete } from "@mui/icons-material";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@ui-mui/textField";
import Select from "@ui-mui/select";
import DatePicker from "@ui-mui/datePicker";
import { IndividualParticipation as ParticipationEntry, IndividualParticipationFormData, activityTypeOptions, ControlledValues } from "@app-types/forms";
import dayjs, { Dayjs } from "dayjs";
import { themeColors } from "@constants/colorCodes";

const IndividualParticipation: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<IndividualParticipationFormData>();

    // Initialize with one empty entry if none exist
    useEffect(() => {
        if (!state?.individualParticipation || state.individualParticipation.length === 0) {
            const update = [...(state?.individualParticipation || [])];
            update.push({
                eventTitle: "",
                startDate: null,
                endDate: null,
                teachingUnits: "",
                type: "",
                points: "",
                videoId: "",
                acknowledgeNumber: "",
                supervisor: "",
            });
            dispatch({
                type: "INDIVIDUAL_PARTICIPATION",
                payload: { individualParticipation: update },
            });
        }
    }, [state?.individualParticipation, dispatch]);

    const handleRemove = (index: number) => {
        const update = [...(state?.individualParticipation || [])];
        update.splice(index, 1);
        dispatch({
            type: "INDIVIDUAL_PARTICIPATION",
            payload: { individualParticipation: update },
        });
    };

    const handleAddMore = () => {
        const update = [...(state?.individualParticipation || [])];
        update.push({
            eventTitle: "",
            startDate: null,
            endDate: null,
            teachingUnits: "",
            type: "",
            points: "",
            videoId: "",
            acknowledgeNumber: "",
            supervisor: "",
        });
        dispatch({
            type: "INDIVIDUAL_PARTICIPATION",
            payload: { individualParticipation: update },
        });
    };

    const handleChange = (name: string, value: unknown, index: number) => {
        const update = [...(state?.individualParticipation || [])];
        update[index] = {
            ...update[index],
            [name]: value,
        } as ParticipationEntry;
        setValue(`${name}${index}`, value, {
            shouldValidate: true,
        });
        dispatch({
            type: "INDIVIDUAL_PARTICIPATION",
            payload: { individualParticipation: update },
        });
    };

    const handleDateChange = (field: keyof IndividualParticipationFormData, value: Dayjs | null) => {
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

    const participationList = state?.individualParticipation || [];

    return (
        <>
            {participationList.length > 0 &&
                participationList.map((item: ParticipationEntry, index: number) => {
                    return (
                        <React.Fragment key={`item_${index}`}>
                            {index > 0 && (
                                <div className="xs:pl-1.5 sm:pl-1.5 md:pl-1 lg:pl-0.5 xl:pl-2 xs:pr-1.5 sm:pr-1.5 md:pr-1 lg:pr-0.5 xl:pr-2">
                                    <hr
                                        style={{
                                            borderTop: "2px solid #D6D8DC",
                                            marginTop: 50,
                                        }}
                                    />
                                </div>
                            )}

                            {/* Event Title and Remove Button */}
                            <Grid container spacing={[4, 4, 2]} sx={{ mt: index > 0 ? 6 : 4 }}>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Controller
                                        name={`eventTitle${index}`}
                                        control={control}
                                        rules={{ required: "Dieses Feld ist ein Pflichtfeld" }}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                className="pedding-0"
                                                sx={{ pl: 1, pr: 1 }}
                                                fullWidth
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                label="Veranstaltungstitel*"
                                                variant="outlined"
                                                value={item?.eventTitle || ""}
                                                onChange={(e) => {
                                                    field.onChange(e.target.value);
                                                    handleChange("eventTitle", e.target.value, index);
                                                }}
                                                errorObject={fieldState.error}
                                            />
                                        )}
                                    />
                                </Grid>
                                {index > 0 && (
                                    <Grid
                                        size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                                        key={`remove${index}`}
                                        sx={{
                                            pl: 1,
                                            pr: 1,
                                            display: "flex",
                                            justifyContent: "flex-end",
                                            alignItems: "center",
                                        }}>
                                        <IconButton
                                            color="error"
                                            aria-label="Remove"
                                            onClick={() => handleRemove(index)}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Grid>
                                )}
                            </Grid>

                            {/* Start Date and End Date */}
                            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                                <DatePicker
                                    name={`startDate${index}`}
                                    control={control}
                                    errors={errors}
                                    label="Startdatum*"
                                    required={true}
                                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                                    onChange={(date: Dayjs | null) => handleDateChange(`startDate${index}`, date)}
                                />
                                <DatePicker
                                    name={`endDate${index}`}
                                    control={control}
                                    errors={errors}
                                    label="Enddatum, falls abweichend"
                                    required={false}
                                    gridSize={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                                    sx={{ pr: 1, width: '100%' }}
                                    minDate={item?.startDate ? dayjs(item.startDate) : undefined}
                                    onChange={(date: Dayjs | null) => handleDateChange(`endDate${index}`, date)}
                                />
                            </Grid>

                            {/* Units and Activity Type */}
                            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Controller
                                        name={`units${index}`}
                                        control={control}
                                        rules={{
                                            required: "Dieses Feld ist ein Pflichtfeld",
                                            pattern: {
                                                value: /^(0|[1-9]\d*)(\.\d+)?$/,
                                                message: "Bitte nur Zahlen eingeben",
                                            },
                                        }}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                className="pedding-0"
                                                sx={{ pl: 1 }}
                                                fullWidth
                                                type="number"
                                                focusColor={themeColors.PrimaryColor}
                                                label="UE*"
                                                variant="outlined"
                                                value={item?.teachingUnits || ""}
                                                onChange={(e) => {
                                                    field.onChange(e.target.value);
                                                    handleChange("teachingUnits", e.target.value, index);
                                                }}
                                                errorObject={fieldState.error}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Select
                                        name={`activityType${index}`}
                                        label="Art*"
                                        options={activityTypeOptions}
                                        value={item?.type || ""}
                                        required={true}
                                        errorObject={errors?.[`type${index}`]}
                                        focusColor={themeColors.PrimaryColor}
                                        register={register}
                                        control={control}
                                        setValue={(name: string, value: unknown) => {
                                            setValue(name, value, { shouldValidate: true });
                                            handleChange("type", value, index);
                                        }}
                                        dispatch={dispatch}
                                        state={state}
                                        controlledValuesKey={`type${index}`}
                                        sx={{ pr: 1 }}
                                    />
                                </Grid>
                            </Grid>

                            {/* Supervisor and Points */}
                            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Controller
                                        name={`supervisor${index}`}
                                        control={control}
                                        rules={{ required: "Dieses Feld ist ein Pflichtfeld" }}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                className="pedding-0"
                                                sx={{ pl: 1 }}
                                                fullWidth
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                label="Betreuer:in*"
                                                variant="outlined"
                                                value={item?.supervisor || ""}
                                                onChange={(e) => {
                                                    field.onChange(e.target.value);
                                                    handleChange("supervisor", e.target.value, index);
                                                }}
                                                errorObject={fieldState.error}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Controller
                                        name={`points${index}`}
                                        control={control}
                                        rules={{
                                            required: false,
                                            pattern: {
                                                value: /^(0|[1-9]\d*)(\.\d+)?$/,
                                                message: "Bitte nur Zahlen eingeben",
                                            },
                                        }}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                className="pedding-0"
                                                sx={{ pr: 1 }}
                                                fullWidth
                                                type="number"
                                                focusColor={themeColors.PrimaryColor}
                                                label="Punkte"
                                                variant="outlined"
                                                value={item?.points || ""}
                                                onChange={(e) => {
                                                    field.onChange(e.target.value);
                                                    handleChange("points", e.target.value, index);
                                                }}
                                                errorObject={fieldState.error}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>

                            {/* VID and AKNR */}
                            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Controller
                                        name={`vid${index}`}
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                className="pedding-0"
                                                sx={{ pl: 1 }}
                                                fullWidth
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                label="VID"
                                                variant="outlined"
                                                value={item?.videoId || ""}
                                                onChange={(e) => {
                                                    field.onChange(e.target.value);
                                                    handleChange("videoId", e.target.value, index);
                                                }}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                    <Controller
                                        name={`aknr${index}`}
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                className="pedding-0"
                                                sx={{ pr: 1 }}
                                                fullWidth
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                label="AKNR"
                                                variant="outlined"
                                                value={item?.acknowledgeNumber || ""}
                                                onChange={(e) => {
                                                    field.onChange(e.target.value);
                                                    handleChange("acknowledgeNumber", e.target.value, index);
                                                }}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </React.Fragment>
                    );
                })}

            {/* Add More Button */}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12} sx={{ pl: 1, pr: 1 }}>
                    <button
                        type="button"
                        className="py-3 bg-white w-full flex font-normal text-base text-[#707070] items-center justify-center border-[1px] border-dashed border-[#D6D8DC] rounded-md cursor-pointer"
                        onClick={handleAddMore}
                    >
                        Bitte klicken, um ein neues Element hinzuzufügen.
                    </button>
                </Grid>
            </Grid>
        </>
    );
};

export default IndividualParticipation; 