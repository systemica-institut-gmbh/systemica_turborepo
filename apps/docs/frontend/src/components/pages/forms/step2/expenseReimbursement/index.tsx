import { Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import TextField from "@ui-mui/textField";
import Checkbox from "@ui-mui/checkbox";
import FileUpload from "@ui-mui/fileUpload";
import { FormContext } from "@context/forms.context";
import { useContext } from "react";
import { ControlledValues, ExpenseReimbursementData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const ExpenseReimbursement: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        clearErrors,
        formState: { errors },
    } = useFormContext<ExpenseReimbursementData>();

    const handleIbanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const previousValue = state?.controlledValues?.iban ?? "";
        const sanitizedValue = e.target.value
            .replace(/\s/g, "")
            .toUpperCase()
            .replace(/[^A-Z0-9]/g, "");

        if (!sanitizedValue) {
            setValue("iban", "", { shouldValidate: true });
            dispatch({
                type: "CONTROLLED_VALUES",
                payload: {
                    controlledValues: {
                        ...state?.controlledValues,
                        iban: "",
                        iAgree: false,
                    } as ControlledValues,
                },
            });
            return "";
        }

        if (sanitizedValue.length > 22) {
            return previousValue;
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

    const deleteFile = (index: number) => {
        const files = [...(state?.uploadedAttachments || [])];
        files.splice(index, 1);

        dispatch({
            type: "UPLOADED_ATTACHMENTS",
            payload: {
                uploadedAttachments: [...files],
            },
        });

        // Trigger validation after file deletion
        setValue("files", files, { shouldValidate: true });
    };

    const onDrop = (files: File[]) => {
        dispatch({
            type: "UPLOADED_ATTACHMENTS",
            payload: {
                uploadedAttachments: files,
            },
        });
    };

    return (
        <>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        sx={{ pl: 1, pr: 1, mt: 4 }}
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        fullWidth
                        label="Telefonnummer*"
                        variant="outlined"
                        errorObject={errors?.phoneNumber}
                        {...register("phoneNumber", {
                            required: "Dieses Feld ist ein Pflichtfeld",
                            pattern: {
                                value: /^(\+\d{1,3}[- ]?)?[\d ]*$/,
                                message: "Ungültiges Telefonnummer.",
                            },
                        })}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={12}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 4,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Zahlungsdetails
                    </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 2,
                            fontWeight: 400,
                            fontSize: 18,
                            color: "#6F7680",
                            fontFamily: "Inter",
                            fontStyle: "normal",
                            lineHeight: 1.6,
                        }}
                    >
                        Bitte ziehen Sie Pfand oder individuelle Ausgaben, die auf dem selben Beleg sind ab und tragen
                        Sie nur den korrigierten Gesamtbetrag nach Abzügen ein.
                    </Typography>
                </Grid>
            </Grid>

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
                                    return "Sollte eine gültige IBAN sein";
                                }
                                return true;
                            },
                        }}
                        render={({ field }) => (
                            <TextField
                                sx={{ pl: 1, pr: 1 }}
                                type="text"
                                focusColor={themeColors.PrimaryColor}
                                fullWidth
                                label="IBAN*"
                                variant="outlined"
                                value={field.value ?? state?.controlledValues?.iban ?? ""}
                                ref={field.ref}
                                onChange={(e) => {
                                    const formattedValue = handleIbanChange(e as React.ChangeEvent<HTMLInputElement>);
                                    field.onChange(formattedValue);
                                }}
                                errorObject={errors?.iban}
                            />
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <TextField
                        className="pedding-0"
                        sx={{ pl: 1, pr: 1 }}
                        fullWidth
                        type="number"
                        focusColor={themeColors.PrimaryColor}
                        label="Gesamtbetrag nach Abzüge*"
                        variant="outlined"
                        slotProps={{
                            htmlInput: { step: "0.01" },
                        }}
                        errorObject={errors?.totalAmount}
                        {...register("totalAmount", { required: "Dieses Feld ist ein Pflichtfeld" })}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={12}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 4,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Belege
                    </Typography>
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={12}>
                    <TextField
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 4,
                            "& .MuiInputLabel-root": {
                                whiteSpace: "initial",
                                paddingRight: 2.5,
                            },
                            "& .MuiInputLabel-shrink": {
                                whiteSpace: "nowrap",
                            },
                        }}
                        fullWidth
                        type="text"
                        focusColor={themeColors.PrimaryColor}
                        label="Der Grund für die Auslage ist sachlich darzulegen und für einen unabhängigen Dritten nachvollziehbar zu formulieren. Zum Beispiel: „Verpflegungspauschale für den Workshop Einführung in die Systemische Therapie, durchgeführt vom 13. bis 14. November 2024 in Stuttgart unter der Leitung von Dr. Anton Meyer."
                        variant="outlined"
                        multiline
                        rows={5}
                        errorObject={errors?.statement}
                        {...register("statement", {
                            required: "Dieses Feld ist ein Pflichtfeld",
                            onChange: (e) => {
                                const value = e.target.value;
                                setValue("statement", value.slice(0, 1300), {
                                    shouldValidate: true,
                                });
                            },
                        })}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1 }}>
                    <Controller
                        name="files"
                        control={control}
                        rules={{
                            validate: () => {
                                if (!state?.uploadedAttachments || state.uploadedAttachments.length === 0) {
                                    return "Dieses Feld ist ein Pflichtfeld";
                                }
                                return true;
                            },
                        }}
                        render={() => (
                            <FileUpload
                                maxSize={1.5}
                                acceptExtensions={["application/pdf"]}
                                maxFiles="10"
                                existingFiles={state?.uploadedAttachments || []}
                                onDropFun={(files: File[]) => {
                                    onDrop(files);
                                    setValue("files", files, { shouldValidate: true });
                                    clearErrors("files");
                                }}
                            />
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    {state?.uploadedAttachments?.map((file, index) => (
                        <div
                            className="xs:ml-0 my-1 flex items-center sm:ml-3"
                            style={{
                                overflowWrap: "anywhere",
                                paddingTop: index > 0 ? "12px" : 0,
                            }}
                            key={file.name}
                        >
                            <div className="mr-2">
                                <svg
                                    className="attachIcon"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M12.4995 6.24963L5.99112 12.8661C5.7567 13.1006 5.625 13.4185 5.625 13.75C5.625 14.0815 5.7567 14.3995 5.99112 14.6339C6.22554 14.8683 6.54348 15 6.875 15C7.20652 15 7.52446 14.8683 7.75888 14.6339L15.5173 6.7674C15.7495 6.53525 15.9336 6.25966 16.0592 5.95634C16.1849 5.65303 16.2495 5.32794 16.2495 4.99963C16.2495 4.67133 16.1849 4.34624 16.0592 4.04293C15.9336 3.73961 15.7495 3.46401 15.5173 3.23187C15.2852 2.99972 15.0096 2.81557 14.7063 2.68994C14.4029 2.5643 14.0778 2.49963 13.7495 2.49963C13.4212 2.49963 13.0961 2.5643 12.7928 2.68994C12.4895 2.81557 12.2139 2.99972 11.9818 3.23187L4.22335 11.0984C3.52009 11.8016 3.125 12.7555 3.125 13.75C3.125 14.7446 3.52009 15.6984 4.22335 16.4017C4.92661 17.1049 5.88044 17.5 6.875 17.5C7.86956 17.5 8.82339 17.1049 9.52665 16.4017L15.937 9.99964"
                                        stroke="#7b7b7b"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <span className="text-base text-[#7b7b7b]">{file.name}</span>
                            <span className="cancelIcon ml-3 cursor-pointer" onClick={() => deleteFile(index)}>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="10"
                                    height="10"
                                    viewBox="0 0 10 10"
                                    fill="none"
                                >
                                    <path
                                        d="M9 1L1 9"
                                        stroke="#0E0E0E"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M9 9L1 1"
                                        stroke="#0E0E0E"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </span>
                        </div>
                    ))}
                </Grid>
            </Grid>

            <Grid container>
                <Grid
                    size={12}
                    sx={{ pl: 1, pr: 1, mt: [(state?.uploadedAttachments?.length || 0) > 0 ? 4 : 0, 0, 4] }}
                >
                    <Checkbox
                        label={
                            <span
                                style={{
                                    fontSize: 16,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                }}
                            >
                                Ich bestätige ich, dass die Angaben auf dem Auslagenersatzbeleg akkurat und vollständig
                                sind.
                            </span>
                        }
                        {...register("iAgree", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        checked={state?.controlledValues?.iAgree}
                        onChange={(e) => {
                            setValue("iAgree", e?.target?.checked, {
                                shouldValidate: true,
                            });
                            dispatch({
                                type: "CONTROLLED_VALUES",
                                payload: {
                                    controlledValues: {
                                        ...state?.controlledValues,
                                        iAgree: e?.target?.checked,
                                    } as ControlledValues,
                                },
                            });
                        }}
                        sx={{
                            pl: [1.5, 1.5, 2.5],
                            pr: 1,
                        }}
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
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="white"
                                    width="16px"
                                    height="16px"
                                >
                                    <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                </svg>
                            </span>
                        }
                    />
                    {errors?.iAgree && (
                        <span className="validationErr">
                            {(errors.iAgree.message as string) || "Dieses Feld ist ein Pflichtfeld"}
                        </span>
                    )}
                </Grid>
            </Grid>
        </>
    );
};

export default ExpenseReimbursement;
