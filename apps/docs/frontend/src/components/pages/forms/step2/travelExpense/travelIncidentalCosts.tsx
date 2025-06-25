import { Grid, IconButton, Typography } from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { FormContext } from "@context/forms.context";
import { FieldError, useFormContext } from "react-hook-form";
import TextField from "@ui-mui/textField";
import { TravelIncidentalCostsData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

interface TravelIncidentalCostsFormData {
    travelIncidentalCosts: TravelIncidentalCostsData[];
    [key: string]: any;
}

interface TravelIncidentalCostsRowData {
    type?: string; // art
    costs?: string; // kosten
    receipts?: File | null; // belege
}

const initialTravelIncidentalCosts: TravelIncidentalCostsRowData = {
    type: "", // art
    costs: "", // kosten
    receipts: null, // belege
};

const TravelIncidentalCosts: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        setValue,
        clearErrors,
        formState: { errors },
    } = useFormContext<TravelIncidentalCostsFormData>();

    const [receiptNames, setReceiptNames] = useState<string[]>([]);
    const [travelIncidentalCosts, setTravelIncidentalCosts] = useState<TravelIncidentalCostsRowData[]>([]);

    useEffect(() => {
        if (state?.travelExpense?.travelIncidentalCosts) {
            const fileNames: string[] = [];
            state.travelExpense.travelIncidentalCosts.forEach((item: TravelIncidentalCostsData, index: number) => {
                if (item.receipts) {
                    fileNames[index] = item.receipts.name;
                }
            });
            setReceiptNames(fileNames);
            setTravelIncidentalCosts(state.travelExpense.travelIncidentalCosts);
        }
    }, [state?.travelExpense?.travelIncidentalCosts]);

    const addMore = () => {
        const updatedRows = [...travelIncidentalCosts, initialTravelIncidentalCosts];
        setTravelIncidentalCosts(updatedRows);
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, travelIncidentalCosts: updatedRows },
            },
        });
    };

    const deleteRow = (index: number) => {
        setReceiptNames((prev) => prev.filter((_, i) => i !== index));
        clearErrors(`travelIncidentalCosts[${index}]`);
        const updatedRows = travelIncidentalCosts.filter((_, rowIndex) => rowIndex !== index);
        setTravelIncidentalCosts(updatedRows);
        setValue(`travelIncidentalCosts[${index}].receipts`, "");

        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, travelIncidentalCosts: updatedRows },
            },
        });
    };

    const handleChange = useCallback(
        (index: number, field: keyof TravelIncidentalCostsRowData, value: string | File) => {
            const updatedData = [...travelIncidentalCosts];
            if (!updatedData[index]) {
                updatedData[index] = { type: "", costs: "", receipts: null };
            }
            updatedData[index] = { ...updatedData[index], [field]: value };
            setTravelIncidentalCosts(updatedData);

            setValue(`travelIncidentalCosts[${index}].${field}`, value, {
                shouldValidate: true,
            });

            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);
            if (!hasValue) {
                Object.keys(updatedData[index]).forEach((key) => {
                    clearErrors(`travelIncidentalCosts[${index}][${key}]`);
                });
            }
        },
        [setValue, clearErrors, travelIncidentalCosts]
    );

    const validateReceipts = (value: FileList, index: number): string | boolean => {
        const file = value[0];
        if (file) {
            const isValidType = ["application/pdf"].includes(file.type);
            const isValidSize = file.size <= 1024 * 1024;
            if (!isValidType || !isValidSize) {
                setValue(`travelIncidentalCosts[${index}].receipts`, "");
                return "Die Datei sollte im PDF Format vorliegen und kleiner als 1MB sein";
            } else {
                clearErrors(`travelIncidentalCosts[${index}].receipts`);
                setReceiptNames((prev) => {
                    const newReceipts = [...prev];
                    newReceipts[index] = file.name;
                    return newReceipts;
                });

                setValue(`travelIncidentalCosts[${index}].receipts`, file, {
                    shouldValidate: true,
                });
                const updatedData = [...travelIncidentalCosts];
                updatedData[index] = { ...updatedData[index], receipts: file };
                setTravelIncidentalCosts(updatedData);
            }
        }
        return true;
    };

    const handleBlur = useCallback(() => {
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE",
            payload: {
                travelExpense: { ...state?.travelExpense, travelIncidentalCosts: travelIncidentalCosts },
            },
        });
    }, [dispatch, state?.travelExpense, travelIncidentalCosts]);

    return (
        <>
            <Grid container spacing={[4, 4, 1]} sx={{ mt: 3 }}>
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
                        Reisenebenkosten
                    </Typography>
                </Grid>
            </Grid>
            <Grid container spacing={[2, 2, 1]} sx={{ mt: 3 }}>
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
                        Bitte weitere tatsächliche Kosten (ggf. Eigenbelege) beispielsweise für Telekommunikation, Porto, Trinkgelder, Parkplatz, Gepäckbeförderung und
                        -aufbewahrung sowie Mautgebühren, etc. angeben.
                    </Typography>
                </Grid>
            </Grid>
            {travelIncidentalCosts?.map((row, index) => {
                return (
                    <Grid container spacing={[1, 1, 2]} sx={{ mt: [2] }} key={index}>
                        <Grid size={{ xs: 3.65, sm: 3.82, md: 3.82, xl: 3.82 }}>
                            <TextField
                                sx={{
                                    "pl": 1,
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.type && (row?.costs || row?.receipts) ? "2px" : "1px",
                                        borderColor: !row?.type && (row?.costs || row?.receipts) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                        borderColor: !row?.type && (row?.costs || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                    },
                                    "& label.Mui-focused": {
                                        color: !row?.type && (row?.costs || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                    },
                                }}
                                className="pedding-0"
                                fullWidth
                                type="text"
                                focusColor={themeColors.PrimaryColor}
                                label="Art"
                                variant="outlined"
                                multiline
                                {...register(`travelIncidentalCosts[${index}].type`, {
                                    required: !!row.costs || !!row.receipts ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                onChange={(e) => {
                                    handleChange(index, "type", e?.target?.value);
                                }}
                                onBlur={handleBlur}
                                value={row?.type || ""}
                                errorObject={errors?.travelIncidentalCosts?.[index]?.type as FieldError | undefined}
                            />
                        </Grid>
                        <Grid size={{ xs: 3.65, sm: 3.82, md: 3.82, xl: 3.82 }}>
                            <TextField
                                sx={{
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.costs && (row?.type || row?.receipts) ? "2px" : "1px",
                                        borderColor: !row?.costs && (row?.type || row?.receipts) ? themeColors.ErrorCode : "#0000003b",
                                    },
                                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                        borderColor: !row?.costs && (row?.type || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                    },
                                    "& label.Mui-focused": {
                                        color: !row?.costs && (row?.type || row?.receipts) ? themeColors.ErrorCode : themeColors.PrimaryColor,
                                    },
                                }}
                                className="pedding-0"
                                fullWidth
                                type="number"
                                focusColor={themeColors.PrimaryColor}
                                label="Kosten"
                                variant="outlined"
                                {...register(`travelIncidentalCosts[${index}].costs`, {
                                    required: !!row?.type || !!row?.receipts ? "Dieses Feld ist ein Pflichtfeld" : false,
                                })}
                                slotProps={{
                                    htmlInput: { step: "0.01" }
                                }}
                                onChange={(e) => handleChange(index, "costs", e?.target?.value)}
                                onBlur={handleBlur}
                                value={row?.costs || ""}
                                errorObject={errors?.travelIncidentalCosts?.[index]?.costs as import("react-hook-form").FieldError | undefined}
                            />
                        </Grid>
                        <Grid size={{ xs: 3.65, sm: 3.82, md: 3.82, xl: 3.82 }}>
                            <input
                                type="file"
                                id={`travelIncidentalCostsFileUpload-${index}`}
                                style={{ display: "none" }}
                                {...register(`travelIncidentalCosts[${index}].receipts`, {
                                    required: {
                                        value: !!(row?.type || row?.costs),
                                        message: ""
                                    }
                                })}
                                onChange={(e) => {
                                    console.log('Travel incidental costs file input onChange triggered');
                                    if (e.target.files) {
                                        validateReceipts(e.target.files, index);
                                    }
                                }}
                            />
                            <label htmlFor={`travelIncidentalCostsFileUpload-${index}`} style={{ cursor: "pointer" }}>
                                <TextField
                                    type="text"
                                    label="Belege"
                                    sx={{
                                        "input": {
                                            height: "unset",
                                            color: "transparent",
                                            width: 0,
                                        },
                                        "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                            borderWidth: !row?.receipts && (row?.type || row?.costs) ? "2px" : "1px",
                                            borderColor: !row?.receipts && (row?.type || row?.costs) ? themeColors.ErrorCode : "#0000003b",
                                        }
                                    }}
                                    focusColor={!row?.receipts && (row?.type || row?.costs) ? themeColors.ErrorCode : themeColors.PrimaryColor}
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
                            {errors?.travelIncidentalCosts?.[index]?.receipts && <span className="validationErr ml-2">{errors?.travelIncidentalCosts?.[index]?.receipts?.message}</span>}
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

export default TravelIncidentalCosts;