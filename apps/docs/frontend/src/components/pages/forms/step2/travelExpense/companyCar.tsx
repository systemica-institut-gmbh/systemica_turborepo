import { Grid, IconButton, Typography } from "@mui/material";
import { useCallback, useContext, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import TextField from "@ui-mui/textField";
import { FormContext } from "@context/forms.context";
import { CompanyVehicleData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

interface CompanyCarFormData {
    companyVehicle: CompanyVehicleData[]; // Firmenfahrzeug
    licensePlate?: string;
    [key: string]: any;
}

interface CompanyCarRowData {
    fuelReceipt?: File | null; // tankbeleg
    amount?: string; // betrag
}

const initialCompanyVehicle: CompanyCarRowData = {
    fuelReceipt: null, // tankbeleg
    amount: "", // betrag
};

const CompanyCar: React.FC = () => {
    const [carFuelReceipts, setCarFuelReceipts] = useState<string[]>([]); // pkwTankbelege
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        clearErrors,
        setValue,
        formState: { errors },
    } = useFormContext<CompanyCarFormData>();
    const [companyVehicle, setCompanyVehicle] = useState<CompanyCarRowData[]>(
        state?.travelExpense?.companyVehicle || [] // Firmenfahrzeug → companyVehicle
    );

    useEffect(() => {
        if (state?.travelExpense?.companyVehicle) { // Reisekosten.Firmenfahrzeug → travelExpense.companyVehicle
            const fileNames: string[] = [];
            state.travelExpense.companyVehicle.forEach((item: CompanyVehicleData, index: number) => {
                if (item.fuelReceipt) { // tankbeleg → fuelReceipt
                    // Assuming item.fuelReceipt is a File object
                    fileNames[index] = item.fuelReceipt.name;
                }
            });

            if (fileNames.length > 0) {
                setCarFuelReceipts(fileNames); // pkwTankbelege → carFuelReceipts
            }

            setCompanyVehicle(state.travelExpense.companyVehicle); // Firmenfahrzeug → companyVehicle
        }
    }, [setValue, state?.travelExpense?.companyVehicle]);

    const addMore = () => {
        const updatedRows = [...companyVehicle, initialCompanyVehicle]; // firmenfahrzeug → companyVehicle
        setCompanyVehicle(updatedRows);
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE", // UPDATE_REISEKOSTEN → UPDATE_TRAVEL_EXPENSE
            payload: {
                travelExpense: { // Reisekosten → travelExpense
                    ...state?.travelExpense,
                    companyVehicle: updatedRows, // Firmenfahrzeug → companyVehicle
                },
            },
        });
    };

    const deleteRow = (index: number) => {
        setCarFuelReceipts((prev) => prev.filter((_, i) => i !== index));
        clearErrors(`companyVehicle[${index}]`); // Firmenfahrzeug → companyVehicle
        const updatedRows = companyVehicle.filter((_, rowIndex) => rowIndex !== index);
        setCompanyVehicle(updatedRows);
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE", // UPDATE_REISEKOSTEN → UPDATE_TRAVEL_EXPENSE
            payload: {
                travelExpense: { // Reisekosten → travelExpense
                    ...state?.travelExpense,
                    companyVehicle: updatedRows, // Firmenfahrzeug → companyVehicle
                },
            },
        });
    };

    const handleChange = useCallback(
        (index: number, field: keyof CompanyCarRowData, value: string | File) => {
            const updatedData = [...companyVehicle]; // firmenfahrzeug → companyVehicle
            updatedData[index] = { ...updatedData[index], [field]: value };

            // Update local state
            setCompanyVehicle(updatedData);

            setValue(`companyVehicle[${index}][${field}]`, value, { // Firmenfahrzeug → companyVehicle
                shouldValidate: true,
            });

            const hasValue = Object.values(updatedData[index]).some((val) => val !== "" && val !== null && val !== undefined);

            if (!hasValue) {
                Object.keys(updatedData[index]).forEach((key) => {
                    clearErrors(`companyVehicle[${index}][${key}]`); // Firmenfahrzeug → companyVehicle
                });
            }
        },
        [clearErrors, setValue, companyVehicle] // firmenfahrzeug → companyVehicle
    );

    const handleBlur = useCallback(() => {
        dispatch({
            type: "UPDATE_TRAVEL_EXPENSE", // UPDATE_REISEKOSTEN → UPDATE_TRAVEL_EXPENSE
            payload: {
                travelExpense: { // Reisekosten → travelExpense
                    ...state?.travelExpense,
                    companyVehicle: companyVehicle, // Firmenfahrzeug: firmenfahrzeug → companyVehicle: companyVehicle
                },
            },
        });
    }, [dispatch, companyVehicle, state?.travelExpense]); // firmenfahrzeug → companyVehicle

    const validateFuelReceipts = (value: FileList, index: number): string | boolean => { // validateBelege → validateFuelReceipts
        const file = value[0];
        if (file) {
            const isValidType = ["application/pdf"].includes(file.type);
            const isValidSize = file.size <= 1024 * 1024;

            if (!isValidType || !isValidSize) {
                setValue(`companyVehicle[${index}].fuelReceipt`, ""); // Firmenfahrzeug.tankbeleg → companyVehicle.fuelReceipt
                return "Die Datei sollte im PDF Format vorliegen und kleiner als 1MB sein";
            } else {
                clearErrors(`companyVehicle[${index}].fuelReceipt`); // Firmenfahrzeug.tankbeleg → companyVehicle.fuelReceipt
                setCarFuelReceipts((prev) => {
                    const newReceipts = [...prev];
                    newReceipts[index] = file.name;
                    return newReceipts;
                });

                setValue(`companyVehicle[${index}].fuelReceipt`, file, { // Firmenfahrzeug.tankbeleg → companyVehicle.fuelReceipt
                    shouldValidate: true,
                });

                const toUpdateData = [...companyVehicle]; // firmenfahrzeug → companyVehicle
                toUpdateData[index] = { ...toUpdateData[index], fuelReceipt: file }; // tankbeleg → fuelReceipt
                setCompanyVehicle(toUpdateData);
            }
        }

        return true;
    };

    return (
        <>
            <Grid container sx={{ mt: [2] }}>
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
                        Bitte spezifizieren Sie die von Ihnen genutzten Fortbewegungsmittel.
                    </Typography>
                </Grid>
            </Grid>

            <Grid container sx={{ mt: [0, 0, 2] }}>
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
                        A. Firmenfahrzeug (ausschliesslich Tankbelege hochladen)
                    </Typography>
                </Grid>
            </Grid>

            {companyVehicle?.map((row, index) => { // firmenfahrzeug → companyVehicle
                return (
                    <Grid key={index} container spacing={[1, 1, 2]} sx={{ mt: 3 }}>
                        <Grid size={{ xs: 5.5, sm: 5.72, md: 5.72, xl: 5.72 }} sx={{ pl: [0, 0, 0, 1] }}>
                            <input
                                type="file"
                                id={`companyVehicleFileUpload-${index}`} // FirmenfahrzeugFileUpload → companyVehicleFileUpload
                                style={{ display: "none" }}
                                {...register(`companyVehicle[${index}].fuelReceipt`, { // Firmenfahrzeug.tankbeleg → companyVehicle.fuelReceipt
                                    required: {
                                        value: !!row?.amount, // Required when amount is filled
                                        message: "" // Empty message - validation fails but no text shown
                                    }
                                })}
                                onChange={(e) => {
                                    console.log('Company car file input onChange triggered');
                                    // Directly call our validation function
                                    if (e.target.files) {
                                        validateFuelReceipts(e.target.files, index);
                                    }
                                }}
                            />
                            <label htmlFor={`companyVehicleFileUpload-${index}`} style={{ cursor: "pointer" }}> {/* FirmenfahrzeugFileUpload → companyVehicleFileUpload */}
                                <TextField
                                    type="text"
                                    label="Tankbeleg"
                                    sx={{
                                        "input": {
                                            height: "unset",
                                            color: "transparent",
                                            width: 0,
                                        },
                                        "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                            borderWidth: !row?.fuelReceipt && row?.amount ? "2px" : "1px", // tankbeleg → fuelReceipt, betrag → amount
                                            borderColor: !row?.fuelReceipt && row?.amount ? themeColors.ErrorCode : "#0000003b", // tankbeleg → fuelReceipt, betrag → amount
                                        },
                                    }}
                                    focusColor={!row?.fuelReceipt && row?.amount ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                    slotProps={{
                                        inputLabel: {
                                            shrink: carFuelReceipts[index] ? true : false,
                                        },
                                        input: {
                                            startAdornment: (
                                                <div className="flex items-center w-full justify-between">
                                                    <p className={`text-base font-normal truncate`}>
                                                        {carFuelReceipts[index] || ""} {/* pkwTankbelege → carFuelReceipts */}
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
                                    fullWidth
                                />
                            </label>

                            {errors?.companyVehicle?.[index]?.fuelReceipt && ( // Firmenfahrzeug → companyVehicle, tankbeleg → fuelReceipt
                                <span className="validationErr ml-2">
                                    {errors?.companyVehicle?.[index]?.fuelReceipt?.message} {/* Firmenfahrzeug → companyVehicle, tankbeleg → fuelReceipt */}
                                </span>
                            )}
                        </Grid>

                        <Grid size={{ xs: 5.5, sm: 5.72, md: 5.72, xl: 5.72 }}>
                            <TextField
                                {...register(`companyVehicle[${index}].amount`, { // Firmenfahrzeug.betrag → companyVehicle.amount
                                    required: !!row?.fuelReceipt, // tankbeleg → fuelReceipt
                                })}
                                type="number"
                                label="Betrag"
                                sx={{
                                    "pr": 1,
                                    "& fieldset, & .MuiOutlinedInput-root fieldset": {
                                        borderWidth: !row?.amount && row?.fuelReceipt ? "2px" : "1px", // betrag → amount, tankbeleg → fuelReceipt
                                        borderColor: !row?.amount && row?.fuelReceipt ? themeColors.ErrorCode : "#0000003b", // betrag → amount, tankbeleg → fuelReceipt
                                    },
                                }}
                                focusColor={!row?.amount && row?.fuelReceipt ? themeColors.ErrorCode : themeColors.PrimaryColor}
                                errorObject={(errors)?.companyVehicle?.[index]?.amount} // Firmenfahrzeug → companyVehicle, betrag → amount
                                fullWidth
                                slotProps={{
                                    htmlInput: { step: "0.01" }
                                }}
                                onChange={(e) => {
                                    handleChange(index, "amount", e?.target?.value); // betrag → amount
                                }}
                                onBlur={handleBlur}
                                value={row?.amount || ""} // betrag → amount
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

export default CompanyCar;