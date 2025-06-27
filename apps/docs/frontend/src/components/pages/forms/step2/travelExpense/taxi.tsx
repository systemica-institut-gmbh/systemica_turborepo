import { Grid, IconButton, Typography } from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { useFormContext, Controller } from "react-hook-form";
import TextField from "@ui-mui/textField";
import DatePicker from "@ui-mui/datePicker";
import { FormContext } from "@context/forms.context";
import dayjs, { Dayjs } from "dayjs";
import { TaxiData, TaxiField, TaxiFormData, TaxiRowData } from "@app-types/forms";
import { formatToDayjs } from "@utils/formatToDayjs";
import { themeColors } from "@constants/colorCodes";

const initialTaxi: TaxiRowData = {
    type: "", // art
    date: null, // datum
    startLocation: "", // startOrt
    endLocation: "", // endOrt
    receipts: null, // belege
    amount: "", // betrag
};

const Taxi: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        clearErrors,
        setValue,
        formState: { errors },
    } = useFormContext<TaxiFormData>();

    const [taxi, setTaxi] = useState<TaxiRowData[]>([]);
    const [receiptNames, setReceiptNames] = useState<string[]>([]);

    useEffect(() => {
        if (state?.travelExpense?.taxi) {
            // Convert Date to Dayjs for internal use
            const convertedData: TaxiRowData[] = state.travelExpense.taxi.map((item: TaxiData) => ({
                type: item.type,
                date: item.date ? dayjs(item.date) : null,
                startLocation: item.startLocation,
                endLocation: item.endLocation,
                receipts: item.receipts,
                amount: item.amount
            }));
            setTaxi(convertedData);
            const fileNames = state.travelExpense.taxi.map((item: TaxiData) =>
                item.receipts ? item.receipts.name : ""
            );
            setReceiptNames(fileNames);
        }
    }, [state?.travelExpense?.taxi]);

    const addMore = () => {
        const updatedRows = [...taxi, initialTaxi];
        setTaxi(updatedRows);
        // Convert Dayjs to Date for storage
        const dataForStorage: TaxiData[] = updatedRows.map(item => ({
            type: item.type,
            date: item.date ? item.date.toDate() : null,
            startLocation: item.startLocation,
            endLocation: item.endLocation,
            receipts: item.receipts,
            amount: item.amount
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, taxi: dataForStorage },
            },
        });
    };

    const deleteRow = (index: number) => {
        clearErrors(`taxi.${index}`);
        setReceiptNames((prev) => prev.filter((_, i) => i !== index));
        const updatedRows = taxi.filter((_, rowIndex) => rowIndex !== index);
        setTaxi(updatedRows);
        // Convert Dayjs to Date for storage
        const dataForStorage: TaxiData[] = updatedRows.map(item => ({
            type: item.type,
            date: item.date ? item.date.toDate() : null,
            startLocation: item.startLocation,
            endLocation: item.endLocation,
            receipts: item.receipts,
            amount: item.amount
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, taxi: dataForStorage },
            },
        });
    };

    const handleChange = useCallback(
        (index: number, field: keyof TaxiRowData, value: string | Dayjs | null) => {
            const updatedData = [...taxi];
            if (!updatedData[index]) {
                updatedData[index] = { type: "", date: null, startLocation: "", endLocation: "", receipts: null, amount: "" };
            }
            updatedData[index] = { ...updatedData[index], [field]: value };
            setTaxi(updatedData);

            // Convert Dayjs to Date for form storage
            const formValue: string | File | Date | null = field === 'date' && value && typeof value === 'object' && 'toDate' in value
                ? (value as Dayjs).toDate()
                : value as (string | File | Date | null);
            setValue(`taxi.${index}.${field}` as TaxiField, formValue, {
                shouldValidate: true,
            });
        },
        [setValue, taxi]
    );

    const dispatchToContext = useCallback((data: TaxiRowData[]) => {
        // Convert Dayjs to Date for storage
        const dataForStorage: TaxiData[] = data.map(item => ({
            type: item.type,
            date: item.date ? item.date.toDate() : null,
            startLocation: item.startLocation,
            endLocation: item.endLocation,
            receipts: item.receipts,
            amount: item.amount
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, taxi: dataForStorage },
            },
        });
    }, [dispatch, state?.travelExpense]);

    const handleBlur = useCallback(() => {
        dispatchToContext(taxi);
    }, [dispatchToContext, taxi]);

    const handleDateChange = useCallback(
        (index: number, value: Dayjs | null) => {
            const updatedData = [...taxi];
            if (!updatedData[index]) {
                updatedData[index] = { type: "", date: null, startLocation: "", endLocation: "", receipts: null, amount: "" };
            }
            updatedData[index] = { ...updatedData[index], date: value };
            setTaxi(updatedData);
            setValue(`taxi.${index}.date` as TaxiField, value ? value.toDate() : null, { shouldValidate: true });

            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);
            if (!hasValue) {
                clearErrors(`taxi.${index}.date`);
            }

            // Use dispatchToContext with setTimeout to avoid render cycle issues
            setTimeout(() => {
                dispatchToContext(updatedData);
            }, 0);
        },
        [clearErrors, setValue, taxi, dispatchToContext]
    );

    const validateReceipts = (value: FileList | undefined, index: number): string | boolean => {
        if (!value || value.length === 0) return true;

        const file = value[0];
        if (file) {
            const isValidType = ["application/pdf"].includes(file.type);
            const isValidSize = file.size <= 1024 * 1024;

            if (!isValidType || !isValidSize) {
                setValue(`taxi.${index}.receipts` as TaxiField, "", { shouldValidate: true });
                return "Die Datei sollte im PDF Format vorliegen und kleiner als 1MB sein";
            } else {
                clearErrors(`taxi.${index}.receipts`);
                setReceiptNames((prev) => {
                    const newBelege = [...prev];
                    newBelege[index] = file.name;
                    return newBelege;
                });

                setValue(`taxi.${index}.receipts`, file, { shouldValidate: true });
                const toUpdateData = taxi;
                toUpdateData[index] = { ...toUpdateData[index], receipts: file };
                setTaxi(toUpdateData);
            }
        }

        return true;
    };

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
                        C. Öffentliche Verkehrsmittel
                    </Typography>
                </Grid>
            </Grid>

            {taxi?.map((row, index) => (
                <div key={index}>
                    <Grid container spacing={[1, 1, 2]} sx={{ mt: 3 }}>
                        <Grid size={{ xs: 2.75, sm: 2.83, md: 2.83, xl: 2.83 }}>
                            <TextField
                                className="pedding-0"
                                fullWidth
                                sx={{
                                    "width": "100%",
                                    "pl": 1,
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.type && (row?.date || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? "2px" : "1px",
                                        borderColor: !row?.type && (row?.date || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? themeColors.ErrorCode : "#0000003b",
                                    }
                                }}
                                type="text"
                                focusColor={!row?.type && (row?.date || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                label="Art"
                                variant="outlined"
                                {...register(`taxi.${index}.type`, {
                                    required: row?.date || row?.startLocation || row?.endLocation || row?.receipts || row?.amount ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                onChange={(e) => handleChange(index, "type", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.type || ""}
                            />
                        </Grid>
                        <Grid size={{ xs: 2.75, sm: 2.83, md: 2.83, xl: 2.83 }}>
                            <input
                                type="file"
                                id={`taxifileUpload-${index}`}
                                style={{ display: "none" }}
                                {...register(`taxi[${index}].receipts` as TaxiField, {
                                    required: {
                                        value: !!(row?.type || row?.date || row?.startLocation || row?.endLocation || row?.amount),
                                        message: "" // Empty message - validation fails but no text shown
                                    }
                                })}
                                onChange={(e) => {
                                    console.log('Taxi file input onChange triggered');
                                    // Directly call our validation function
                                    if (e.target.files) {
                                        validateReceipts(e.target.files, index);
                                    }
                                }}
                            />
                            <label htmlFor={`taxifileUpload-${index}`} style={{ cursor: "pointer" }}>
                                <TextField
                                    className="hover-effect"
                                    type="text"
                                    id="taxifileUpload"
                                    label="Belege"
                                    sx={{
                                        "input": {
                                            height: "unset",
                                            color: "transparent",
                                            width: 0,
                                        },
                                        "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                            borderWidth: !row?.receipts && (row?.type || row?.date || row?.startLocation || row?.endLocation || row?.amount) ? "2px" : "1px",
                                            borderColor: !row?.receipts && (row?.type || row?.date || row?.startLocation || row?.endLocation || row?.amount) ? themeColors.ErrorCode : "#0000003b",
                                        },
                                    }}
                                    focusColor={!row?.receipts && (row?.type || row?.date || row?.startLocation || row?.endLocation || row?.amount) ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                    fullWidth
                                    slotProps={{
                                        htmlInput: { className: "text-base", readOnly: true },
                                        inputLabel: {
                                            shrink: receiptNames[index] ? true : false,
                                        },
                                        input: {
                                            startAdornment: (
                                                <div className="flex items-center w-full justify-between">
                                                    <p className={`text-base font-normal truncate`}>
                                                        {receiptNames[index] || ""} {/* taxiBelege → receiptNames */}
                                                    </p>
                                                    <svg
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 28 28"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        style={{ minWidth: 24, marginRight: 10 }}>
                                                        <path
                                                            d="M17.4994 8.74951L8.38756 18.0126C8.05937 18.3408 7.875 18.7859 7.875 19.25C7.875 19.7142 8.05937 20.1593 8.38756 20.4875C8.71575 20.8157 9.16087 21 9.625 21C10.0891 21 10.5342 20.8157 10.8624 20.4875L21.7242 9.47439C22.0492 9.14938 22.307 8.76354 22.4829 8.3389C22.6588 7.91426 22.7494 7.45914 22.7494 6.99951C22.7494 6.53988 22.6588 6.08476 22.4829 5.66012C22.307 5.23548 22.0492 4.84964 21.7242 4.52464C21.3992 4.19963 21.0134 3.94182 20.5888 3.76593C20.1641 3.59004 19.709 3.49951 19.2494 3.49951C18.7897 3.49951 18.3346 3.59004 17.91 3.76593C17.4853 3.94182 17.0995 4.19963 16.7745 4.52464L5.91269 15.5377C4.92812 16.5223 4.375 17.8577 4.375 19.25C4.375 20.6424 4.92812 21.9778 5.91269 22.9624C6.89726 23.9469 8.23261 24.5 9.625 24.5C11.0174 24.5 12.3527 23.9469 13.3373 22.9624L22.3119 13.9995"
                                                            stroke={"#808080"}
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                            ),
                                            readOnly: true,
                                        }
                                    }}
                                />
                            </label>
                            {errors?.taxi?.[index]?.receipts && <span className="validationErr ml-2">{errors?.taxi?.[index]?.receipts?.message}</span>}
                        </Grid>
                    </Grid>

                    <Grid key={index} container spacing={[1, 1, 2]} sx={{ mt: 3 }}>
                        <Grid size={{ xs: 2.75, sm: 2.83, md: 2.83, xl: 2.83 }}>
                            <Controller
                                name={`taxi.${index}.date`}
                                control={control}
                                rules={{
                                    required: {
                                        value: !!row?.type || !!row?.startLocation || !!row?.endLocation || !!row?.receipts || !!row?.amount,
                                        message: "Dieses Feld ist ein Pflichtfeld",
                                    },
                                }}
                                render={({ field }) => (
                                    <>
                                        <DatePicker
                                            name={`taxi.${index}.date`}
                                            control={control}
                                            gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                            className="pedding-0"
                                            errors={errors}
                                            sx={{
                                                pl: 1,
                                                width: "100%",
                                                "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                                    borderWidth: !row?.date && (row?.type || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? "2px" : "1px",
                                                    borderColor: !row?.date && (row?.type || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? themeColors.ErrorCode : "#0000003b",
                                                },
                                                "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                    borderColor: !row?.date && (row?.type || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                                },
                                                "& label.Mui-focused": {
                                                    color: !row?.date && (row?.type || row?.startLocation || row?.endLocation || row?.receipts || row?.amount) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                                },
                                            }}
                                            onChange={(newValue: Dayjs | null) => {
                                                if (newValue) {
                                                    const validDate = formatToDayjs(newValue);
                                                    if (validDate && validDate.isValid()) {
                                                        field.onChange(validDate);
                                                        handleDateChange(index, validDate);
                                                    }
                                                } else {
                                                    field.onChange(null);
                                                    handleDateChange(index, null);
                                                }
                                            }}
                                            views={["year", "month", "day"]}
                                            openTo="day"
                                            label="Datum"
                                            format="DD.MM.YYYY"
                                        />
                                        {errors?.taxi?.[index]?.date && <span className="validationErr ml-2">{errors.taxi[index].date?.message}</span>}
                                    </>
                                )}
                            />
                        </Grid>

                        <Grid size={{ xs: 2.75, sm: 2.83, md: 2.83, xl: 2.83 }}>
                            <TextField
                                className="pedding-0"
                                fullWidth
                                type="text"
                                focusColor={themeColors.PrimaryColor}
                                label="Startort"
                                variant="outlined"
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.startLocation && (row?.date || row?.endLocation || row?.amount) ? "2px" : "1px",
                                        borderColor: !row?.startLocation && (row?.date || row?.endLocation || row?.amount) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                }}
                                {...register(`taxi.${index}.startLocation`, {
                                    required: !row?.startLocation && (row?.date || row?.endLocation || row?.amount) ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                onChange={(e) => handleChange(index, "startLocation", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.startLocation || ""}
                            />
                        </Grid>

                        <Grid size={{ xs: 2.75, sm: 2.83, md: 2.83, xl: 2.83 }}>
                            <TextField
                                className="pedding-0"
                                fullWidth
                                type="text"
                                focusColor={themeColors.PrimaryColor}
                                label="Endort"
                                variant="outlined"
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.endLocation && (row?.date || row?.startLocation || row?.amount) ? "2px" : "1px",
                                        borderColor: !row?.endLocation && (row?.date || row?.startLocation || row?.amount) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                }}
                                {...register(`taxi.${index}.endLocation`, {
                                    required: !row?.endLocation && (row?.date || row?.startLocation || row?.amount) ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                onChange={(e) => handleChange(index, "endLocation", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.endLocation || ""}
                            />
                        </Grid>

                        <Grid size={{ xs: 2.75, sm: 2.83, md: 2.83, xl: 2.83 }}>
                            <TextField
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor={themeColors.PrimaryColor}
                                label="Betrag"
                                variant="outlined"
                                slotProps={{
                                    htmlInput: { step: "0.01" }
                                }}
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.amount && (row?.date || row?.startLocation || row?.endLocation) ? "2px" : "1px",
                                        borderColor: !row?.amount && (row?.date || row?.startLocation || row?.endLocation) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                }}
                                {...register(`taxi.${index}.amount`, {
                                    required: row?.date || row?.startLocation || row?.endLocation ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                onChange={(e) => handleChange(index, "amount", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.amount || ""}
                            />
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
                </div>
            ))}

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

export default Taxi; 