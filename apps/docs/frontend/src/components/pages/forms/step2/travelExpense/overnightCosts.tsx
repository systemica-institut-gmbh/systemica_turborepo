import { Grid, IconButton, MenuItem, Typography, Tooltip } from "@mui/material";
import TextField from "@ui-mui/textField";
import DatePicker from "@ui-mui/datePicker";
import { useCallback, useContext, useEffect, useState } from "react";
import { FormContext } from "@context/forms.context";
import { useFormContext } from "react-hook-form";
import { Dayjs } from "dayjs";
import { formatToDayjs } from "@utils/formatToDayjs";
import { ControlledValues, OvernightCostsData, OvernightCostsField, OvernightCostsFormData, OvernightCostsRowData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const initialOvernightCosts: OvernightCostsRowData = {
    checkIn: null,
    checkOut: null,
    costs: "",
    meals: "",
    receipts: null,
};

const OvernightCosts: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        clearErrors,
        formState: { errors },
    } = useFormContext<OvernightCostsFormData>();

    const [receiptNames, setReceiptNames] = useState<string[]>([]);
    const [overnightCosts, setOvernightCosts] = useState<OvernightCostsRowData[]>([]);

    useEffect(() => {
        if (state?.travelExpense?.overnightCosts) {
            // Convert Date to Dayjs for internal use
            const convertedData = state.travelExpense.overnightCosts.map((item: OvernightCostsData) => ({
                checkIn: item.checkIn ? formatToDayjs(item.checkIn) : null,
                checkOut: item.checkOut ? formatToDayjs(item.checkOut) : null,
                costs: item.costs,
                meals: item.meals,
                receipts: item.receipts
            }));
            setOvernightCosts(convertedData);

            const fileNames = state.travelExpense.overnightCosts.map((item: OvernightCostsData) =>
                item.receipts ? item.receipts.name : ""
            );
            setReceiptNames(fileNames);
        }
    }, [state?.travelExpense?.overnightCosts]);

    const addMore = () => {
        const updatedRows = [...overnightCosts, initialOvernightCosts];
        setOvernightCosts(updatedRows);
        // Convert Dayjs to Date for storage
        const dataForStorage = updatedRows.map(item => ({
            checkIn: item.checkIn ? item.checkIn.toDate() : null,
            checkOut: item.checkOut ? item.checkOut.toDate() : null,
            costs: item.costs,
            meals: item.meals,
            receipts: item.receipts
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, overnightCosts: dataForStorage },
            },
        });
    };

    const deleteRow = (index: number) => {
        setReceiptNames((prev) => prev.filter((_, i) => i !== index));
        clearErrors(`overnightCosts[${index}]`);

        const updatedRows = overnightCosts.filter((_, rowIndex) => rowIndex !== index);
        setOvernightCosts(updatedRows);
        setValue(`overnightCosts[${index}].receipts` as OvernightCostsField, null);

        // Convert Dayjs to Date for storage
        const dataForStorage = updatedRows.map(item => ({
            checkIn: item.checkIn ? item.checkIn.toDate() : null,
            checkOut: item.checkOut ? item.checkOut.toDate() : null,
            costs: item.costs,
            meals: item.meals,
            receipts: item.receipts
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, overnightCosts: dataForStorage },
            },
        });
    };

    const handleChange = useCallback(
        (index: number, field: keyof OvernightCostsRowData, value: string | Dayjs | null) => {
            const updatedData = [...overnightCosts];
            if (!updatedData[index]) {
                updatedData[index] = { checkIn: null, checkOut: null, costs: "", meals: "", receipts: null };
            }
            updatedData[index] = { ...updatedData[index], [field]: value };
            setOvernightCosts(updatedData);

            // Convert Dayjs to Date for form storage
            const formValue: string | File | Date | null = (field === 'checkIn' || field === 'checkOut') && value && typeof value === 'object' && 'toDate' in value
                ? (value as Dayjs).toDate()
                : value as (string | File | Date | null);
            setValue(`overnightCosts[${index}].${field}` as OvernightCostsField, formValue, {
                shouldValidate: true,
            });

            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);
            if (!hasValue) {
                Object.keys(updatedData[index]).forEach((key) => {
                    clearErrors(`overnightCosts[${index}][${key}]`);
                });
            }
        },
        [setValue, clearErrors, overnightCosts]
    );

    const validateReceipts = (value: FileList, index: number): string | boolean => {
        const file = value[0];
        if (file) {
            const isValidType = ["application/pdf"].includes(file.type);
            const isValidSize = file.size <= 1024 * 1024;
            if (!isValidType || !isValidSize) {
                setValue(`overnightCosts[${index}].receipts` as OvernightCostsField, null);
                return "Die Datei sollte im PDF Format vorliegen und kleiner als 1MB sein";
            } else {
                clearErrors(`overnightCosts[${index}].receipts`);
                setReceiptNames((prev) => {
                    const newReceipts = [...prev];
                    newReceipts[index] = file.name;
                    return newReceipts;
                });

                setValue(`overnightCosts[${index}].receipts` as OvernightCostsField, file, {
                    shouldValidate: true,
                });
                const updatedData = [...overnightCosts];
                updatedData[index] = { ...updatedData[index], receipts: file };
                setOvernightCosts(updatedData);
            }
        }
        return true;
    };

    const dispatchToContext = useCallback((data: OvernightCostsRowData[]) => {
        // Convert Dayjs to Date for storage
        const dataForStorage = data.map(item => ({
            checkIn: item.checkIn ? item.checkIn.toDate() : null,
            checkOut: item.checkOut ? item.checkOut.toDate() : null,
            costs: item.costs,
            meals: item.meals,
            receipts: item.receipts
        }));
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, overnightCosts: dataForStorage },
            },
        });
    }, [dispatch, state?.travelExpense]);

    const handleBlur = useCallback(() => {
        dispatchToContext(overnightCosts);
    }, [dispatchToContext, overnightCosts]);

    const handleDateChange = useCallback(
        (index: number, field: 'checkIn' | 'checkOut', value: Dayjs | null) => {
            const updatedData = [...overnightCosts];
            if (!updatedData[index]) {
                updatedData[index] = { checkIn: null, checkOut: null, costs: "", meals: "", receipts: null };
            }
            updatedData[index] = { ...updatedData[index], [field]: value };
            setOvernightCosts(updatedData);
            setValue(`overnightCosts[${index}].${field}` as OvernightCostsField, value ? value.toDate() : null, { shouldValidate: true });

            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);
            if (!hasValue) {
                clearErrors(`overnightCosts[${index}][${field}]`);
            }

            // Use dispatchToContext with setTimeout to avoid render cycle issues
            setTimeout(() => {
                dispatchToContext(updatedData);
            }, 0);
        },
        [setValue, clearErrors, overnightCosts, dispatchToContext]
    );

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 3 }}>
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
                        Übernachtungskosten
                    </Typography>
                </Grid>
            </Grid>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 2 }}>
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
                        Bitte zwischen der Erstattung der tatsächlichen Kosten und der Pauschale wählen.
                    </Typography>
                </Grid>
            </Grid>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 5, md: 4.74, xl: 4.74 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1, pr: [1, 0] }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Erstattungsart*"
                        variant="outlined"
                        select
                        value={state?.controlledValues?.reimbursementType || ""}
                        errorObject={errors?.reimbursementType}
                        {...register("reimbursementType")}
                        onChange={(e) => {
                            setValue("reimbursementType", e?.target?.value as "Tatsächliche Kosten" | "Pauschale", {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        reimbursementType: e?.target?.value,
                                    } as ControlledValues,
                                },
                            });
                        }}>
                        <MenuItem value="Tatsächliche Kosten">Tatsächliche Kosten</MenuItem>
                        <MenuItem value="Pauschale">Pauschale</MenuItem>
                    </TextField>
                </Grid>
            </Grid>
            {state?.controlledValues?.reimbursementType === "Tatsächliche Kosten" && (
                <>
                    {overnightCosts?.map((row, index) => {
                        const hasOtherFields = !!row?.checkOut || !!row?.costs || !!row?.meals || !!row?.receipts;
                        const checkInRequired = hasOtherFields;
                        const checkOutRequired = !!row?.checkIn || !!row?.costs || !!row?.meals || !!row?.receipts;
                        const costsRequired = !!row?.checkIn || !!row?.checkOut || !!row?.meals || !!row?.receipts;

                        return (
                            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }} key={`OvernightCosts${index}`}>
                                <Grid size={{ xs: 6, sm: 2.295, md: 2.295, xl: 2.295 }}>
                                    <DatePicker
                                        name={`overnightCosts[${index}].checkIn`}
                                        control={control}
                                        errors={errors}
                                        label="Check-in"
                                        required={checkInRequired}
                                        gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                        className="pedding-0"
                                        sx={{
                                            pl: 1,
                                            width: "100%",
                                            "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                                borderWidth: !row?.checkIn && (row?.checkOut || row?.costs || row?.meals || row?.receipts) ? "2px" : "1px",
                                                borderColor: !row?.checkIn && (row?.checkOut || row?.costs || row?.meals || row?.receipts) ? themeColors.ErrorCode : "#0000003b",
                                            },
                                            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                borderColor: !row?.checkIn && (row?.checkOut || row?.costs || row?.meals || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                            },
                                            "& label.Mui-focused": {
                                                color: !row?.checkIn && (row?.checkOut || row?.costs || row?.meals || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                            },
                                        }}
                                        onChange={(date: Dayjs | null) => {
                                            handleDateChange(index, "checkIn", date);
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6, sm: 2.295, md: 2.295, xl: 2.295 }}>
                                    <DatePicker
                                        name={`overnightCosts[${index}].checkOut`}
                                        control={control}
                                        errors={errors}
                                        label="Check-out"
                                        required={checkOutRequired}
                                        gridSize={{ xs: 12, sm: 12, md: 12, xl: 12 }}
                                        className="pedding-0"
                                        minDate={row?.checkIn || undefined}
                                        sx={{
                                            width: "100%",
                                            "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                                borderWidth: !row?.checkOut && (row?.checkIn || row?.costs || row?.meals || row?.receipts) ? "2px" : "1px",
                                                borderColor: !row?.checkOut && (row?.checkIn || row?.costs || row?.meals || row?.receipts) ? themeColors.ErrorCode : "#0000003b",
                                            },
                                            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                borderColor: !row?.checkOut && (row?.checkIn || row?.costs || row?.meals || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                            },
                                            "& label.Mui-focused": {
                                                color: !row?.checkOut && (row?.checkIn || row?.costs || row?.meals || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                            },
                                        }}
                                        onChange={(date: Dayjs | null) => {
                                            handleDateChange(index, "checkOut", date);
                                        }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6, sm: 2.295, md: 2.295, xl: 2.295 }}>
                                    <TextField
                                        className="pedding-0"
                                        fullWidth
                                        type="number"
                                        focusColor={themeColors.PrimaryColor}
                                        label="Kosten"
                                        variant="outlined"
                                        slotProps={{
                                            htmlInput: { step: "0.01" }
                                        }}
                                        {...register(`overnightCosts[${index}].costs`, {
                                            required: costsRequired ? "Dieses Feld ist ein Pflichtfeld" : false,
                                        })}
                                        onChange={(e) => handleChange(index, "costs", e?.target?.value)}
                                        onBlur={handleBlur}
                                        value={row?.costs || ""}
                                        errorObject={errors?.overnightCosts?.[index]?.costs}
                                    />
                                </Grid>
                                <Grid size={{ xs: 6, sm: 2.295, md: 2.295, xl: 2.295 }}>
                                    <Tooltip
                                        title="Falls Verpflegungsmehraufwendungen vergütet und entsprechend gekürzt werden, muss die Hotelrechnung nicht zusätzlich gekürzt zu werden."
                                        placement="top"
                                        arrow>
                                        <TextField
                                            className="pedding-0"
                                            fullWidth
                                            type="number"
                                            focusColor={themeColors.PrimaryColor}
                                            label="davon Verpflegung"
                                            variant="outlined"
                                            slotProps={{
                                                htmlInput: { step: "0.01" }
                                            }}
                                            onChange={(e) => handleChange(index, "meals", e?.target?.value)}
                                            onBlur={handleBlur}
                                            value={row?.meals || "0"}
                                        />
                                    </Tooltip>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 2.295, md: 2.295, xl: 2.295 }}>
                                    <input
                                        type="file"
                                        id={`overnightfileUpload-${index}`}
                                        style={{ display: "none" }}
                                        {...register(`overnightCosts[${index}].receipts`, {
                                            required: {
                                                value: !!(row?.checkIn || row?.checkOut || row?.costs || row?.meals),
                                                message: ""
                                            }
                                        })}
                                        onChange={(e) => {
                                            console.log('File input onChange triggered');

                                            if (e.target.files) {
                                                validateReceipts(e.target.files, index);
                                            }
                                        }}
                                    />
                                    <label htmlFor={`overnightfileUpload-${index}`} style={{ cursor: "pointer" }}>
                                        <TextField
                                            type="text"
                                            id="overnightfileUpload"
                                            label="Belege"
                                            sx={{
                                                "input": {
                                                    height: "unset",
                                                    color: "transparent",
                                                    width: 0,
                                                },
                                                "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                                    borderWidth: !row?.receipts && (row?.checkIn || row?.checkOut || row?.meals || row?.costs) ? "2px" : "1px",
                                                    borderColor: !row?.receipts && (row?.checkIn || row?.checkOut || row?.meals || row?.costs) ? themeColors.ErrorCode : "#0000003b",
                                                },
                                            }}
                                            focusColor={!row?.receipts && (row?.checkIn || row?.checkOut || row?.meals || row?.costs) ? themeColors.ErrorCode : themeColors.PrimaryColor}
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
                                                                {receiptNames[index] || ""}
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
                                    {errors?.overnightCosts?.[index]?.receipts && <span className="validationErr ml-2">{errors?.overnightCosts?.[index]?.receipts?.message}</span>}
                                </Grid>
                                <Grid
                                    size={{ xs: 6, sm: 0.5, md: 0.5, xl: 0.5 }}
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
            )}
        </>
    );
};

export default OvernightCosts;