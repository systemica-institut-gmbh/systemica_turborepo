import React, { Fragment, useCallback, useContext, useEffect, useState } from "react";
import { Grid, IconButton, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import DatePicker from "@ui-mui/datePicker";
import Checkbox from "@ui-mui/checkbox";
import { FormContext } from "../../../../../context/forms.context";
import { useFormContext } from "react-hook-form";
import { Dayjs } from "dayjs";
import { formatToDayjs } from "../../../../../utils/formatToDayjs";
import { ControlledValues } from "../../../../../types/forms";
import { CompletionCertificateFormData, PracticalActivityData } from "../../../../../types/forms";

interface PracticalActivityRowData {
    cooperationPartner?: string;
    scope?: string;
    startDate?: Dayjs | null;
    endDate?: Dayjs | null;
}

const initialPracticalActivity: PracticalActivityRowData = {
    cooperationPartner: "",
    scope: "",
    startDate: null,
    endDate: null,
};

const CompletionCertificate: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        setValue,
        control,
        clearErrors,
        formState: { errors },
    } = useFormContext<CompletionCertificateFormData>();

    const [practicalActivity, setPracticalActivity] = useState<PracticalActivityRowData[]>(
        state?.completionCertificate?.practicalActivity?.map((item: PracticalActivityData) => ({
            cooperationPartner: item.cooperationPartner,
            scope: item.scope,
            startDate: item.startDate ? formatToDayjs(item.startDate) : null,
            endDate: item.endDate ? formatToDayjs(item.endDate) : null,
        })) || [initialPracticalActivity]
    );

    const [practicalActivity2, setPracticalActivity2] = useState<PracticalActivityRowData[]>(
        state?.completionCertificate?.practicalActivity2?.map((item: PracticalActivityData) => ({
            cooperationPartner: item.cooperationPartner,
            scope: item.scope,
            startDate: item.startDate ? formatToDayjs(item.startDate) : null,
            endDate: item.endDate ? formatToDayjs(item.endDate) : null,
        })) || [initialPracticalActivity]
    );

    const addMore = (flag: number = 1) => {
        if (!state) return;

        let updateState = { ...state.completionCertificate };
        if (flag === 1) {
            const updatedRows = [...practicalActivity, initialPracticalActivity];
            setPracticalActivity(updatedRows);
            updateState.practicalActivity = updatedRows.map(row => ({
                cooperationPartner: row.cooperationPartner,
                scope: row.scope,
                startDate: row.startDate ? row.startDate.toDate() : null,
                endDate: row.endDate ? row.endDate.toDate() : null,
            }));
        } else if (flag === 2) {
            const updatedRows = [...practicalActivity2, initialPracticalActivity];
            setPracticalActivity2(updatedRows);
            updateState.practicalActivity2 = updatedRows.map(row => ({
                cooperationPartner: row.cooperationPartner,
                scope: row.scope,
                startDate: row.startDate ? row.startDate.toDate() : null,
                endDate: row.endDate ? row.endDate.toDate() : null,
            }));
        }

        dispatch({
            type: "UPDATE_COMPLETION_CERTIFICATE",
            payload: {
                completionCertificate: updateState,
            },
        });
    };

    const deleteRow = (index: number, flag: number = 1) => {
        if (!state) return;

        let updateState = { ...state.completionCertificate };
        if (flag === 1 && (updateState?.practicalActivity?.length || 0) > 1) {
            clearErrors(`practicalActivity[${index}]`);
            let updatedRows = practicalActivity.filter((_, rowIndex) => rowIndex !== index);
            setPracticalActivity(updatedRows);
            updateState.practicalActivity = updatedRows.map(row => ({
                cooperationPartner: row.cooperationPartner,
                scope: row.scope,
                startDate: row.startDate ? row.startDate.toDate() : null,
                endDate: row.endDate ? row.endDate.toDate() : null,
            }));
        } else if (flag === 2 && (updateState?.practicalActivity2?.length || 0) > 1) {
            clearErrors(`practicalActivity2[${index}]`);
            let updatedRows = practicalActivity2.filter((_, rowIndex) => rowIndex !== index);
            setPracticalActivity2(updatedRows);
            updateState.practicalActivity2 = updatedRows.map(row => ({
                cooperationPartner: row.cooperationPartner,
                scope: row.scope,
                startDate: row.startDate ? row.startDate.toDate() : null,
                endDate: row.endDate ? row.endDate.toDate() : null,
            }));
        }

        dispatch({
            type: "UPDATE_COMPLETION_CERTIFICATE",
            payload: {
                completionCertificate: updateState,
            },
        });
    };

    const handleChange = useCallback(
        (index: number, field: keyof PracticalActivityRowData, value: string | Dayjs | null, flag: number = 1) => {
            const toUpdateData = flag === 1 ? [...practicalActivity] : [...practicalActivity2];
            toUpdateData[index] = { ...toUpdateData[index], [field]: value };

            let hasValue = Object.values(toUpdateData[index]).some((val) => val !== "" && val !== null && val !== undefined);

            if (flag === 1) {
                setPracticalActivity(toUpdateData);
                setValue(`practicalActivity[${index}][${field}]` as any, value, { shouldValidate: true });
                if (!hasValue) {
                    Object.keys(toUpdateData[index]).forEach((key) => {
                        clearErrors(`practicalActivity[${index}][${key}]` as any);
                    });
                }
            } else if (flag === 2) {
                setPracticalActivity2(toUpdateData);
                setValue(`practicalActivity2[${index}][${field}]` as any, value, { shouldValidate: true });
                if (!hasValue) {
                    Object.keys(toUpdateData[index]).forEach((key) => {
                        clearErrors(`practicalActivity2[${index}][${key}]` as any);
                    });
                }
            }
        },
        [clearErrors, setValue, practicalActivity, practicalActivity2]
    );

    const handleBlur = useCallback(
        (flag: number = 1) => {
            if (!state) return;

            let updateState = { ...state.completionCertificate };
            if (flag === 1) {
                updateState.practicalActivity = practicalActivity.map(row => ({
                    cooperationPartner: row.cooperationPartner,
                    scope: row.scope,
                    startDate: row.startDate ? row.startDate.toDate() : null,
                    endDate: row.endDate ? row.endDate.toDate() : null,
                }));
            } else if (flag === 2) {
                updateState.practicalActivity2 = practicalActivity2.map(row => ({
                    cooperationPartner: row.cooperationPartner,
                    scope: row.scope,
                    startDate: row.startDate ? row.startDate.toDate() : null,
                    endDate: row.endDate ? row.endDate.toDate() : null,
                }));
            }
            dispatch({
                type: "UPDATE_COMPLETION_CERTIFICATE",
                payload: {
                    completionCertificate: updateState,
                },
            });
        },
        [dispatch, practicalActivity, practicalActivity2, state?.completionCertificate]
    );

    const handleGotCredit = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e?.target?.checked) {
            setValue("practicalActivityCreditScope", "");
            setValue("practicalActivityCredit2Scope", "");
            setValue("theoreticalTrainingCreditScope", "");
            setValue("treatmentUnitsCreditScope", "");
            setValue("supervisionUnitsCreditScope", "");
            setValue("individualSupervisionCreditScope", "");
            setValue("selfExperienceCreditScope", "");
            setValue("freePeakCreditScope", "");
        }

        setValue("gotCredit", e?.target?.checked, {
            shouldValidate: true,
        });
        dispatch({
            type: "CONTROLLED_VALUES",
            payload: {
                controlledValues: {
                    ...state?.controlledValues,
                    gotCredit: e?.target?.checked,
                } as ControlledValues,
            },
        });
    };

    useEffect(() => {
        if (state?.completionCertificate?.practicalActivity) {
            setPracticalActivity(
                state.completionCertificate.practicalActivity.map((item: PracticalActivityData) => ({
                    cooperationPartner: item.cooperationPartner,
                    scope: item.scope,
                    startDate: item.startDate ? formatToDayjs(item.startDate) : null,
                    endDate: item.endDate ? formatToDayjs(item.endDate) : null,
                }))
            );
        }
        if (state?.completionCertificate?.practicalActivity2) {
            setPracticalActivity2(
                state.completionCertificate.practicalActivity2.map((item: PracticalActivityData) => ({
                    cooperationPartner: item.cooperationPartner,
                    scope: item.scope,
                    startDate: item.startDate ? formatToDayjs(item.startDate) : null,
                    endDate: item.endDate ? formatToDayjs(item.endDate) : null,
                }))
            );
        }
    }, [state?.completionCertificate]);

    return (
        <>
            {/* Praktische Tätigkeit */}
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
                        Praktische Tätigkeit
                    </Typography>
                </Grid>
            </Grid>
            {practicalActivity?.map((row, index) => {
                return (
                    <Fragment key={index}>
                        <Grid container spacing={2} sx={{ mt: 4 }}>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <TextField
                                    className="pedding-0"
                                    sx={{ pl: 1 }}
                                    fullWidth
                                    type="text"
                                    focusColor="#005859"
                                    label="Kooperationspartner der PT I"
                                    variant="outlined"
                                    multiline
                                    {...register(`practicalActivity[${index}].cooperationPartner` as any, {
                                        required: !!row?.scope || !!row?.startDate || !!row?.endDate,
                                    })}
                                    onChange={(e) => handleChange(index, "cooperationPartner", e?.target?.value)}
                                    onBlur={() => handleBlur()}
                                    value={row?.cooperationPartner || ""}
                                    errorObject={errors?.practicalActivity?.[index]?.cooperationPartner}
                                />
                            </Grid>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <TextField
                                    className="pedding-0"
                                    sx={{ pr: 1 }}
                                    fullWidth
                                    type="number"
                                    focusColor="#005859"
                                    label="Umfang PT I"
                                    variant="outlined"
                                    {...register(`practicalActivity[${index}].scope` as any, {
                                        required: !!row?.cooperationPartner || !!row?.startDate || !!row?.endDate,
                                        validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                    })}
                                    slotProps={{
                                        htmlInput: { step: "1", min: "0" }
                                    }}
                                    onChange={(e) => handleChange(index, "scope", e?.target?.value)}
                                    onBlur={() => handleBlur()}
                                    value={row?.scope || ""}
                                    errorObject={errors?.practicalActivity?.[index]?.scope}
                                />
                            </Grid>
                            <Grid
                                size={{ xs: 0.5, sm: 0.8, md: 0.3, xl: 0.3 }}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}>
                                <IconButton onClick={() => deleteRow(index, 1)}>
                                    <svg className="cursor-pointer" width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M26.9995 7L4.99951 7.00001" stroke="#ef0303" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M11 3H21" stroke="#ef0303" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path
                                            d="M25 7V26C25 26.2652 24.8946 26.5196 24.7071 26.7071C24.5196 26.8946 24.2652 27 24 27H8C7.73478 27 7.48043 26.8946 7.29289 26.7071C7.10536 26.5196 7 26.2652 7 26V7"
                                            stroke="#ef0303"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </IconButton>
                            </Grid>
                        </Grid>
                        <Grid container spacing={2} sx={{ mt: 4 }}>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <DatePicker
                                    name={`practicalActivity[${index}].startDate`}
                                    control={control}
                                    errors={errors}
                                    label="Startdatum"
                                    required={!!row?.endDate || !!row?.cooperationPartner || !!row?.scope}
                                    gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                    className="pedding-0"
                                    sx={{ pl: 1, width: "100%" }}
                                    onBlur={handleBlur}
                                    onChange={(date: Dayjs | null) => {
                                        handleChange(index, "startDate", date);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <DatePicker
                                    name={`practicalActivity[${index}].endDate`}
                                    control={control}
                                    errors={errors}
                                    label="Enddatum"
                                    required={!!row?.startDate || !!row?.cooperationPartner || !!row?.scope}
                                    gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                    className="pedding-0"
                                    sx={{ pr: 1, width: "100%" }}
                                    onBlur={handleBlur}
                                    onChange={(date: Dayjs | null) => {
                                        handleChange(index, "endDate", date);
                                    }}
                                />
                            </Grid>
                        </Grid>
                    </Fragment>
                );
            })}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 3, pl: [0, 0, 0, 1], pr: [0, 0, 0, 1] }}>
                <Grid size={12}>
                    <button
                        type="button"
                        className="py-3 bg-white w-full flex font-normal text-base text-[#707070] items-center justify-center border-[1px] border-dashed border-[#D6D8DC] rounded-md"
                        onClick={() => addMore(1)}>
                        Bitte klicken, um ein neues Element hinzuzufügen.
                    </button>
                </Grid>
            </Grid>

            {/* Praktische Tätigkeit II */}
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
                        Praktische Tätigkeit II
                    </Typography>
                </Grid>
            </Grid>
            {practicalActivity2?.map((row, index) => {
                return (
                    <Fragment key={index}>
                        <Grid container spacing={2} sx={{ mt: 4 }}>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <TextField
                                    className="pedding-0"
                                    sx={{ pl: 1 }}
                                    fullWidth
                                    type="text"
                                    focusColor="#005859"
                                    label="Kooperationspartner der PT II"
                                    variant="outlined"
                                    multiline
                                    {...register(`practicalActivity2[${index}].cooperationPartner` as any, {
                                        required: !!row?.scope || !!row?.startDate || !!row?.endDate,
                                    })}
                                    onChange={(e) => handleChange(index, "cooperationPartner", e?.target?.value, 2)}
                                    onBlur={() => handleBlur(2)}
                                    value={row?.cooperationPartner || ""}
                                    errorObject={errors?.practicalActivity2?.[index]?.cooperationPartner}
                                />
                            </Grid>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <TextField
                                    className="pedding-0"
                                    sx={{ pr: 1 }}
                                    fullWidth
                                    type="number"
                                    focusColor="#005859"
                                    label="Umfang PT II"
                                    variant="outlined"
                                    {...register(`practicalActivity2[${index}].scope` as any, {
                                        required: !!row?.cooperationPartner || !!row?.startDate || !!row?.endDate,
                                        validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                    })}
                                    slotProps={{
                                        htmlInput: { step: "1", min: "0" }
                                    }}
                                    onChange={(e) => handleChange(index, "scope", e?.target?.value, 2)}
                                    onBlur={() => handleBlur(2)}
                                    value={row?.scope || ""}
                                    errorObject={errors?.practicalActivity2?.[index]?.scope}
                                />
                            </Grid>
                            <Grid
                                size={{ xs: 0.5, sm: 0.8, md: 0.3, xl: 0.3 }}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}>
                                <IconButton onClick={() => deleteRow(index, 2)}>
                                    <svg className="cursor-pointer" width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M26.9995 7L4.99951 7.00001" stroke="#ef0303" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M11 3H21" stroke="#ef0303" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path
                                            d="M25 7V26C25 26.2652 24.8946 26.5196 24.7071 26.7071C24.5196 26.8946 24.2652 27 24 27H8C7.73478 27 7.48043 26.8946 7.29289 26.7071C7.10536 26.5196 7 26.2652 7 26V7"
                                            stroke="#ef0303"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </IconButton>
                            </Grid>
                        </Grid>
                        <Grid container spacing={2} sx={{ mt: 4 }}>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <DatePicker
                                    name={`practicalActivity2[${index}].startDate`}
                                    control={control}
                                    errors={errors}
                                    label="Startdatum"
                                    required={!!row?.endDate || !!row?.cooperationPartner || !!row?.scope}
                                    gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                    className="pedding-0"
                                    sx={{ pl: 1, width: "100%" }}
                                    onBlur={handleBlur}
                                    onChange={(date: Dayjs | null) => {
                                        handleChange(index, "startDate", date, 2);
                                    }}
                                />
                            </Grid>
                            <Grid size={{ xs: 5.6, sm: 5.6, md: 5.8, xl: 5.8 }}>
                                <DatePicker
                                    name={`practicalActivity2[${index}].endDate`}
                                    control={control}
                                    errors={errors}
                                    label="Enddatum"
                                    required={!!row?.startDate || !!row?.cooperationPartner || !!row?.scope}
                                    gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                    className="pedding-0"
                                    sx={{ pr: 1, width: "100%" }}
                                    onBlur={handleBlur}
                                    onChange={(date: Dayjs | null) => {
                                        handleChange(index, "endDate", date, 2);
                                    }}
                                />
                            </Grid>
                        </Grid>
                    </Fragment>
                );
            })}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 3, pl: [0, 0, 0, 1], pr: [0, 0, 0, 1] }}>
                <Grid size={12}>
                    <button
                        type="button"
                        className="py-3 bg-white w-full flex font-normal text-base text-[#707070] items-center justify-center border-[1px] border-dashed border-[#D6D8DC] rounded-md"
                        onClick={() => addMore(2)}>
                        Bitte klicken, um ein neues Element hinzuzufügen.
                    </button>
                </Grid>
            </Grid>

            {/* Theoretische Ausbildung */}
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
                        Theoretische Ausbildung
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Umfang"
                        variant="outlined"
                        {...register("theoreticalTrainingScope", {
                            required: false,
                            validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                        })}
                        slotProps={{
                            htmlInput: { step: "1", min: "0" }
                        }}
                        errorObject={errors?.theoreticalTrainingScope}
                    />
                </Grid>
            </Grid>

            {/* Praktische Ausbildung */}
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
                        Praktische Ausbildung
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Umfang der Behandlungseinheiten"
                        variant="outlined"
                        {...register("treatmentUnitsScope", {
                            required: false,
                            validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                        })}
                        slotProps={{
                            htmlInput: { step: "1", min: "0" }
                        }}
                        errorObject={errors?.treatmentUnitsScope}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Umfang der Supervisionseinheiten"
                        variant="outlined"
                        {...register("supervisionUnitsScope", {
                            required: false,
                            validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                        })}
                        slotProps={{
                            htmlInput: { step: "1", min: "0" }
                        }}
                        errorObject={errors?.supervisionUnitsScope}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Umfang der Einzelsupervisionen"
                        variant="outlined"
                        {...register("individualSupervisionScope", {
                            required: false,
                            validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                        })}
                        slotProps={{
                            htmlInput: { step: "1", min: "0" }
                        }}
                        errorObject={errors?.individualSupervisionScope}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Supervisor:innen"
                        variant="outlined"
                        {...register("supervisors", { required: false })}
                        multiline
                        errorObject={errors?.supervisors}
                    />
                </Grid>
            </Grid>

            {/* Selbsterfahrung */}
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
                        Selbsterfahrung
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Umfang"
                        variant="outlined"
                        {...register("selfExperienceScope", {
                            required: false,
                            validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                        })}
                        slotProps={{
                            htmlInput: { step: "1", min: "0" }
                        }}
                        errorObject={errors?.selfExperienceScope}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pr: 1 }}
                        fullWidth
                        type="text"
                        focusColor="#005859"
                        label="Selbsterfahrungsleiter:innen"
                        variant="outlined"
                        {...register("selfExperienceInstructors", { required: false })}
                        multiline
                        errorObject={errors?.selfExperienceInstructors}
                    />
                </Grid>
            </Grid>

            {/* Freie Spitze */}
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
                        Freie Spitze
                    </Typography>
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1 }}
                        fullWidth
                        type="number"
                        focusColor="#005859"
                        label="Umfang"
                        variant="outlined"
                        {...register("freePeakScope", {
                            required: false,
                            validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                        })}
                        slotProps={{
                            htmlInput: { step: "1", min: "0" }
                        }}
                        errorObject={errors?.freePeakScope}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                Meine Ausbildung wurde vollständig abgeschlossen
                            </span>
                        }
                        checked={state?.controlledValues?.trainingCompleted}
                        {...register("trainingCompleted", { required: true })}
                        onChange={(e) => {
                            setValue("trainingCompleted", e?.target?.checked, {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        trainingCompleted: e?.target?.checked,
                                    } as ControlledValues,
                                },
                            });
                        }}
                        sx={{ pl: [1.5, 1.5, 2.5], pr: 1 }}
                        icon={
                            <span
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    display: "inline-block",
                                    border: "1px solid #a4a4a4",
                                    borderRadius: "2px",
                                }}
                            />
                        }
                        checkedIcon={
                            <span
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    display: "inline-block",
                                    border: "1px solid #1E9091",
                                    borderRadius: "2px",
                                    backgroundColor: "#1E9091",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16px" height="16px">
                                    <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                </svg>
                            </span>
                        }
                    />
                    {errors.trainingCompleted && <span className="validationErr ml-4">Dieses Feld ist ein Pflichtfeld</span>}
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 2 }}>
                <Grid size={12}>
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}>
                                Teile meiner Ausbildung wurden anerkannt.
                            </span>
                        }
                        checked={state?.controlledValues?.gotCredit}
                        {...register("gotCredit", { required: false })}
                        onChange={handleGotCredit}
                        sx={{ pl: [1.5, 1.5, 2.5], pr: 1 }}
                        icon={
                            <span
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    display: "inline-block",
                                    border: "1px solid #a4a4a4",
                                    borderRadius: "2px",
                                }}
                            />
                        }
                        checkedIcon={
                            <span
                                style={{
                                    width: "18px",
                                    height: "18px",
                                    display: "inline-block",
                                    border: "1px solid #1E9091",
                                    borderRadius: "2px",
                                    backgroundColor: "#1E9091",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16px" height="16px">
                                    <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                </svg>
                            </span>
                        }
                    />
                    {errors.gotCredit && <span className="validationErr ml-4">Dieses Feld ist ein Pflichtfeld</span>}
                </Grid>
            </Grid>

            {state?.controlledValues?.gotCredit && (
                <>
                    <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pl: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Praktische Tätigkeit Umfang PT I"
                                variant="outlined"
                                {...register("practicalActivityCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.practicalActivityCreditScope}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pr: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Praktische Tätigkeit Umfang PT II"
                                variant="outlined"
                                {...register("practicalActivityCredit2Scope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.practicalActivityCredit2Scope}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pl: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Theoretische Ausbildung Umfang"
                                variant="outlined"
                                {...register("theoreticalTrainingCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.theoreticalTrainingCreditScope}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pr: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Umfang der Behandlungseinheiten"
                                variant="outlined"
                                {...register("treatmentUnitsCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.treatmentUnitsCreditScope}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pl: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Umfang der Supervisionseinheiten"
                                variant="outlined"
                                {...register("supervisionUnitsCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.supervisionUnitsCreditScope}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pr: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Umfang der Einzelsupervisionen"
                                variant="outlined"
                                {...register("individualSupervisionCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.individualSupervisionCreditScope}
                            />
                        </Grid>
                    </Grid>
                    <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pl: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Selbsterfahrung Umfang"
                                variant="outlined"
                                {...register("selfExperienceCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.selfExperienceCreditScope}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                            <TextField
                                sx={{ pr: 1 }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor="#005859"
                                label="Freie Spitze Umfang"
                                variant="outlined"
                                {...register("freePeakCreditScope", {
                                    required: "Dieses Feld ist ein Pflichtfeld",
                                    validate: (value) => Number.isInteger(Number(value)) || "Es sind nur Ganzzahlen zulässig",
                                })}
                                slotProps={{
                                    htmlInput: { step: "1", min: "0" }
                                }}
                                errorObject={errors?.freePeakCreditScope}
                            />
                        </Grid>
                    </Grid>
                </>
            )}
        </>
    );
};

export default CompletionCertificate; 