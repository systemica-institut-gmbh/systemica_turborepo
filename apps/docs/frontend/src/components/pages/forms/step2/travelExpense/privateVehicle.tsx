import React, { useCallback, useContext, useEffect, useState } from "react";
import { Grid, IconButton, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import { Controller, useFormContext } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import { FormContext } from "@context/forms.context";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { formatToDayjs } from "@utils/formatToDayjs";
import {
    PrivateVehicleData,
    PrivateVehicleFormData,
    PrivateVehicleRowData,
    PrivateVehicleField
} from "@app-types/forms";
import DatePicker from "@ui-mui/datePicker";
import { themeColors } from "@constants/colorCodes";

// Initialize dayjs plugins
// (already done in root, but safe to repeat)
dayjs.extend(customParseFormat);

const initialPrivateVehicle: PrivateVehicleRowData = {
    date: null,
    startLocation: "",
    endLocation: "",
    mileage: "",
};

const PrivateVehicle: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        clearErrors,
        formState: { errors },
    } = useFormContext<PrivateVehicleFormData>();

    const [privateVehicle, setPrivateVehicle] = useState<PrivateVehicleRowData[]>([]);

    useEffect(() => {
        if (state?.travelExpense?.privateVehicle) {
            // Convert Date to Dayjs for internal use
            const convertedData = state.travelExpense.privateVehicle.map((item: PrivateVehicleData) => ({
                ...item,
                date: item.date ? formatToDayjs(item.date) : null
            }));
            setPrivateVehicle(convertedData);
        }
    }, [state?.travelExpense?.privateVehicle]);

    const addMore = () => {
        const updatedRows = [...privateVehicle, initialPrivateVehicle];
        setPrivateVehicle(updatedRows);
        // Convert Dayjs to Date for storage
        const dataForStorage = updatedRows.map(item => ({
            ...item,
            date: item.date ? item.date.toDate() : null
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, privateVehicle: dataForStorage },
            },
        });
    };

    const deleteRow = (index: number) => {
        clearErrors(`privateVehicle[${index}]`);
        const updatedRows = privateVehicle.filter((_, rowIndex) => rowIndex !== index);
        setPrivateVehicle(updatedRows);
        // Convert Dayjs to Date for storage
        const dataForStorage = updatedRows.map(item => ({
            ...item,
            date: item.date ? item.date.toDate() : null
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, privateVehicle: dataForStorage },
            },
        });
    };

    const dispatchToContext = useCallback((data: PrivateVehicleRowData[]) => {
        // Convert Dayjs to Date for storage
        const dataForStorage = data.map(item => ({
            ...item,
            date: item.date ? item.date.toDate() : null
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, privateVehicle: dataForStorage },
            },
        });
    }, [dispatch, state?.travelExpense]);

    const handleBlur = useCallback(() => {
        dispatchToContext(privateVehicle);
    }, [dispatchToContext, privateVehicle]);

    const handleChange = useCallback(
        (index: number, field: keyof PrivateVehicleRowData, value: string | Dayjs | null) => {
            const updatedData = [...privateVehicle];
            updatedData[index] = { ...updatedData[index], [field]: value };
            setPrivateVehicle(updatedData);
            // Convert Dayjs to Date for form storage
            const formValue: string | Date | null = field === 'date' && value && typeof value === 'object' && 'toDate' in value
                ? (value as Dayjs).toDate()
                : value as (string | Date | null);
            setValue(`privateVehicle[${index}].${field}` as PrivateVehicleField, formValue, { shouldValidate: true });
            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);
            if (!hasValue) {
                Object.keys(updatedData[index]).forEach((key) => {
                    clearErrors(`privateVehicle[${index}].${key}`);
                });
            }
        },
        [clearErrors, setValue, privateVehicle]
    );

    const handleDateChange = useCallback(
        (index: number, value: Dayjs | null) => {
            const updatedData = [...privateVehicle];
            updatedData[index] = { ...updatedData[index], date: value };
            setPrivateVehicle(updatedData);
            setValue(`privateVehicle[${index}].date` as PrivateVehicleField, value ? value.toDate() : null, { shouldValidate: true });

            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);
            if (!hasValue) {
                clearErrors(`privateVehicle[${index}].date`);
            }

            // Use dispatchToContext with setTimeout to avoid render cycle issues
            setTimeout(() => {
                dispatchToContext(updatedData);
            }, 0);
        },
        [clearErrors, setValue, privateVehicle, dispatchToContext]
    );

    return (
        <>
            <Grid container spacing={[4, 4, 1]} sx={{ mt: 3 }}>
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
                        B. Privatfahrzeug
                    </Typography>
                </Grid>
            </Grid>
            {privateVehicle?.length > 0 && (
                <Grid container spacing={[4, 4, 1]} sx={{ mt: 3 }}>
                    <Grid size={{ xs: 12, sm: 3.12, md: 2.77, xl: 2.77 }}>
                        <TextField
                            className="pedding-0"
                            sx={{ pr: 1, pl: 1 }}
                            fullWidth
                            type="text"
                            focusColor={themeColors.PrimaryColor}
                            label="Kennzeichen"
                            variant="outlined"
                            {...register("licensePlate")}
                            multiline
                        />
                    </Grid>
                </Grid>
            )}
            {privateVehicle?.map((row, index) => {
                return (
                    <Grid key={index} container spacing={[1, 1, 2]} sx={{ mt: 3 }}>
                        <Grid size={{ xs: 2.75, sm: 3.12, md: 2.77, xl: 2.77 }}>
                            <Controller
                                name={`privateVehicle[${index}].date`}
                                control={control}
                                rules={{
                                    required: row?.startLocation || row?.endLocation || row?.mileage ? true : false,
                                }}
                                render={({ field }) => (
                                    <>
                                        <DatePicker
                                            name={`privateVehicle[${index}].date`}
                                            control={control}
                                            gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                            className="pedding-0"
                                            sx={{
                                                pl: 1,
                                                width: "100%",
                                                "& .MuiInputBase-root": {
                                                    width: "100%"
                                                },
                                                "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                                    borderWidth: !row?.date && (row?.mileage || row?.startLocation || row?.endLocation) ? "2px" : "1px",
                                                    borderColor: !row?.date && (row?.mileage || row?.startLocation || row?.endLocation) ? themeColors.ErrorCode : "#0000003b",
                                                },
                                                "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                    borderColor: !row?.date && (row?.mileage || row?.startLocation || row?.endLocation) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                                },
                                                "& label.Mui-focused": {
                                                    color: !row?.date && (row?.mileage || row?.startLocation || row?.endLocation) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                                },
                                            }}
                                            onChange={(newValue: Dayjs | null) => {
                                                if (newValue) {
                                                    const validDate = formatToDayjs(newValue);
                                                    if (validDate && validDate.isValid()) {
                                                        field.onChange(validDate);
                                                        handleDateChange(index, validDate);
                                                    }
                                                }
                                            }}
                                            views={["year", "month", "day"]}
                                            openTo="day"
                                            label="Datum"
                                            format="DD.MM.YYYY"
                                        />
                                    </>
                                )}
                            />
                        </Grid>

                        <Grid size={{ xs: 2.75, sm: 2.75, md: 2.87, xl: 2.87 }}>
                            <TextField
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.startLocation && (row?.date || row?.endLocation || row?.mileage) ? "2px" : "1px",
                                        borderColor: !row?.startLocation && (row?.date || row?.endLocation || row?.mileage) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                }}
                                focusColor={!row?.startLocation && (row?.date || row?.endLocation || row?.mileage) ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                className="pedding-0"
                                fullWidth
                                type="text"
                                label="Startort"
                                variant="outlined"
                                {...register(`privateVehicle[${index}].startLocation`, {
                                    required: row?.date || row?.endLocation || row?.mileage ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                multiline
                                onChange={(e) => {
                                    handleChange(index, "startLocation", e?.target?.value);
                                }}
                                onBlur={handleBlur}
                                value={row?.startLocation}
                            />
                        </Grid>
                        <Grid size={{ xs: 2.75, sm: 2.75, md: 2.87, xl: 2.87 }}>
                            <TextField
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.endLocation && (row?.date || row?.startLocation || row?.mileage) ? "2px" : "1px",
                                        borderColor: !row?.endLocation && (row?.date || row?.startLocation || row?.mileage) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                }}
                                focusColor={!row?.endLocation && (row?.date || row?.startLocation || row?.mileage) ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                className="pedding-0"
                                fullWidth
                                type="text"
                                label="Endort"
                                variant="outlined"
                                {...register(`privateVehicle[${index}].endLocation`, {
                                    required: row?.date || row?.startLocation || row?.mileage ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                multiline
                                onChange={(e) => handleChange(index, "endLocation", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.endLocation}
                            />
                        </Grid>
                        <Grid size={{ xs: 2.75, sm: 2.75, md: 2.87, xl: 2.87 }}>
                            <TextField
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.mileage && (row?.date || row?.startLocation || row?.endLocation) ? "2px" : "1px",
                                        borderColor: !row?.mileage && (row?.date || row?.startLocation || row?.endLocation) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                }}
                                focusColor={!row?.mileage && (row?.date || row?.startLocation || row?.endLocation) ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                label="Km"
                                variant="outlined"
                                {...register(`privateVehicle[${index}].mileage`, {
                                    required: row?.date || row?.startLocation || row?.endLocation ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                slotProps={{
                                    htmlInput: { step: "0.01" }
                                }}
                                onChange={(e) => handleChange(index, "mileage", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.mileage}
                            />
                            {errors?.privateVehicle?.[index]?.mileage && <span className="validationErr ml-2">{errors?.privateVehicle?.[index]?.mileage?.message}</span>}
                        </Grid>
                        <Grid
                            size={{ xs: 1, sm: 0.5, md: 0.5, xl: 0.5 }}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}>
                            <IconButton onClick={() => deleteRow(index)}>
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
                );
            })}
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 3, pl: [0, 0, 0, 1], pr: [0, 0, 0, 1] }}>
                <Grid size={12}>
                    <button
                        type="button"
                        className="py-3 bg-white w-full flex font-normal text-base text-[#707070] items-center justify-center border-[1px] border-dashed border-[#D6D8DC] rounded-md"
                        onClick={addMore}>
                        Bitte klicken, um ein neues Element hinzuzufügen.
                    </button>
                </Grid>
            </Grid>
        </>
    );
};

export default PrivateVehicle;