'use client';

import { Box, Button, Grid, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Select from "@ui-mui/select";
import { themeColors } from "@constants/colorCodes";
import { useAuth } from "@context/auth.context";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import { UserData, AccountSettingsFormData } from "@app-types/user";

const AccountSettings = () => {
    const {
        register,
        handleSubmit,
        control,
        setValue,
        getValues,
        formState: { errors },
    } = useForm<AccountSettingsFormData>();

    const [userData, setUserData] = useState<UserData>({});
    const [dataFound, setDatafound] = useState<boolean>(false);
    const [iban, setIban] = useState<string>("");
    const router = useRouter();
    const { state, dispatch } = useAuth();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.name;
        const value = e.target.value;
        const updateData = { ...userData };
        updateData[name] = value;
        setUserData(updateData);
        setValue(name as string, value, { shouldValidate: true });
    };

    const handleIbanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\s/g, ""); // Remove spaces

        if (value) {
            const limit = value.replace(/\s/g, "").length;
            if (limit <= 22) {
                const formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
                setValue("iban", formattedValue);
                setIban(formattedValue);
            }
        } else {
            setValue("iban", "");
            setIban("");
        }
    };

    const setDefaultValues = (fieldNames: string[], data: UserData) => {
        fieldNames.forEach((fieldName) => {
            if (fieldName !== "_id") {
                setValue(fieldName as string, data[fieldName] || "", { shouldValidate: true });
            }
        });
    };

    const onSubmit = async (data: AccountSettingsFormData) => {
        try {
            const finalData = {
                ...userData,
                ...data,
                email: userData?.email,
                priceForSingle: Number(data.priceForSingle),
                priceForGroup: Number(data.priceForGroup),
            };

            // Conditionally remove password if not provided
            if (finalData.newPassword) {
                finalData.password = finalData.newPassword;
            } else {
                delete finalData.password;
            }

            // Remove unwanted fields
            const fieldsToRemove = ['_id', 'status', 'newPassword', 'confirmPassword'] as const;
            fieldsToRemove.forEach((key) => {
                delete finalData[key as keyof typeof finalData];
            });

            const response = await axiosInstance.post('/account-settings', finalData);

            if (response?.status === 200) {
                const responseData: UserData = response?.data?.data;
                localStorage.setItem("sv-loggedin", "true");
                localStorage.setItem("sv-token", responseData?.token || "");
                localStorage.setItem("sv-user-data", JSON.stringify(responseData));
                localStorage.setItem("sv-is-admin", responseData?.isAdmin?.toString() || "0");
                dispatch({
                    type: "LOGIN",
                    payload: { isLoggedin: true, userData: responseData },
                });
                if (state?.userData?.status === 0 && state?.userData?.isFirst === 0) {
                    router.push("/landing");
                }
            }
        } catch (error: any) {
            if (error?.response?.status === 401 || error?.response?.status === 403) {
                router.push("/login");
            } else if (error?.response?.data?.message) {
                toast.error(error?.response?.data?.message);
            } else {
                toast.error(SOMETHING_WRONG);
            }
        }
    };

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await axiosInstance.get(`/account-settings`);
                const responseData: UserData = response?.data?.data;
                if (response?.status === 200) {
                    if (responseData?.isAdmin === 1) {
                        router.push("/admin");
                    }
                    responseData.confirmPassword = "";
                    setIban(responseData?.iban || "");
                    setUserData(responseData);
                    setDefaultValues(Object.keys(responseData), responseData);
                    if (responseData?.isFirst === 0) {
                        setDatafound(true);
                    }
                } else {
                    toast.error(SOMETHING_WRONG);
                }
            } catch (error: any) {
                if (
                    error?.response?.status === 401 ||
                    error?.response?.status === 403
                ) {
                    router.push("/login");
                } else if (error?.response?.data?.message) {
                    toast.error(error?.response?.data?.message);
                } else {
                    toast.error(SOMETHING_WRONG);
                }
            }
        }
        const checkIsAdmin = localStorage.getItem("sv-is-admin");
        if (checkIsAdmin === "1") {
            router.push("/admin");
        } else {
            fetchData();
        }
    }, [router, dispatch]);

    // Options for salutation select
    const salutationOptions = [
        { value: "Herr", label: "männlich" },
        { value: "Frau", label: "weiblich" },
        { value: " ", label: "divers" },
    ];

    return (
        <div className="main-content">
            <div className="user-main-content py-14 px-44 w-full flex flex-col items-center">
                {state?.userData?.status !== undefined &&
                    <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
                        {state?.userData?.status === 0 && state?.userData?.isFirst === 0 && (
                            <div className="form-middle">
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }} sx={{ pl: 1, pr: 1 }}>
                                        <Typography
                                            sx={{
                                                ml: 0,
                                                fontWeight: 700,
                                                fontSize: 36,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Hallo {state?.userData?.firstName} {state?.userData?.lastName}
                                        </Typography>
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }} sx={{ pl: 1, pr: 1, pt: 3 }}>
                                        <Typography
                                            sx={{
                                                ml: 0,
                                                fontWeight: 700,
                                                fontSize: 20,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Ihr Benutzerkonto wurde erstellt. Bitte kontaktieren Sie uns
                                            um Ihr Konto freizuschalten.
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </div>
                        )}
                        {(state?.userData?.status !== 0 || (state?.userData?.status === 0 && state?.userData?.isFirst === 1)) && (
                            <div className="form-middle">
                                <Grid container>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography
                                            sx={{
                                                mt: 0,
                                                pl: 1,
                                                fontWeight: 700,
                                                fontSize: 36,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Kontoeinstellungen
                                        </Typography>
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography
                                            sx={{
                                                mt: 3,
                                                pl: 1,
                                                fontWeight: 700,
                                                fontSize: 20,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Persönliche Angaben
                                        </Typography>
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 3, xl: 3 }}>
                                        <Select
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            name="salutation"
                                            label="Anrede*"
                                            options={salutationOptions}
                                            value={userData?.salutation || ""}
                                            required={true}
                                            errorObject={errors?.salutation}
                                            focusColor={themeColors.PrimaryColor}
                                            register={register}
                                            control={control}
                                            setValue={setValue}
                                            dispatch={dispatch}
                                            controlledValuesKey="salutation"
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 3, xl: 3 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            className="pedding-0"
                                            type="text"
                                            label="Titel"
                                            variant="outlined"
                                            errorObject={errors?.title}
                                            value={userData?.title || ""}
                                            focusColor={themeColors.PrimaryColor}
                                            {...register("title", { onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="firstName"
                                            fullWidth
                                            label="Vorname*" // Keeping German label for UI
                                            variant="outlined"
                                            errorObject={errors?.firstName}
                                            value={userData?.firstName || ""}
                                            {...register("firstName", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="lastName"
                                            fullWidth
                                            label="Nachname*" // Keeping German label for UI
                                            variant="outlined"
                                            errorObject={errors?.lastName}
                                            value={userData?.lastName || ""}
                                            {...register("lastName", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="streetAndHouseNumber"
                                            fullWidth
                                            label="Strasse und Hausnummer*"
                                            variant="outlined"
                                            errorObject={errors?.streetAndHouseNumber}
                                            value={userData?.streetAndHouseNumber || ""}
                                            {...register("streetAndHouseNumber", {
                                                required: "Dieses Feld ist ein Pflichtfeld",
                                                onChange: handleChange
                                            })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="number"
                                            focusColor={themeColors.PrimaryColor}
                                            id="postalCode"
                                            fullWidth
                                            label="PLZ*"
                                            variant="outlined"
                                            errorObject={errors?.postalCode}
                                            value={userData?.postalCode || ""}
                                            {...register("postalCode", {
                                                required: "Dieses Feld ist ein Pflichtfeld",
                                                pattern: {
                                                    value: /^\d{1,5}$/,
                                                    message: "Bitte nur Zahlen eingeben",
                                                },
                                                maxLength: {
                                                    value: 5,
                                                    message: "Bitte maximal fünf Zeichen eingeben",
                                                },
                                                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                                                    if (e.target.value.length <= 5) {
                                                        handleChange(e);
                                                    }
                                                }
                                            })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="city"
                                            fullWidth
                                            label="Ort*"
                                            variant="outlined"
                                            errorObject={errors?.city}
                                            value={userData?.city || ""}
                                            {...register("city", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="country"
                                            fullWidth
                                            label="Land*"
                                            variant="outlined"
                                            errorObject={errors?.country}
                                            value={userData?.country || ""}
                                            {...register("country", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="phone"
                                            fullWidth
                                            label="Telefon"
                                            variant="outlined"
                                            errorObject={errors?.phone}
                                            value={userData?.phone || ""}
                                            {...register("phone", {
                                                required: false,
                                                pattern: {
                                                    value: /^\d{1,20}$/,
                                                    message: "Ungültige Telefonnummer",
                                                },
                                                onChange: handleChange
                                            })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid container>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography
                                            sx={{
                                                pl: 1,
                                                pr: 1,
                                                mt: 6,
                                                fontWeight: 700,
                                                fontSize: 20,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Berufsbezogene Angaben und Bankinformationen
                                        </Typography>
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="jobTitle"
                                            fullWidth
                                            label="Berufsbezeichnung"
                                            variant="outlined"
                                            errorObject={errors?.jobTitle}
                                            value={userData?.jobTitle || ""}
                                            {...register("jobTitle", { onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="taxNumber"
                                            fullWidth
                                            label="Steuernummer*"
                                            variant="outlined"
                                            errorObject={errors?.taxNumber}
                                            value={userData?.taxNumber || ""}
                                            {...register("taxNumber", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="bankName"
                                            fullWidth
                                            label="Bankname*"
                                            variant="outlined"
                                            errorObject={errors?.bankName}
                                            value={userData?.bankName || ""}
                                            {...register("bankName", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="bic"
                                            fullWidth
                                            label="BIC*"
                                            variant="outlined"
                                            errorObject={errors?.bic}
                                            value={userData?.bic || ""}
                                            {...register("bic", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
                                        <Controller
                                            name="iban"
                                            control={control}
                                            rules={{ required: "IBAN is required" }}
                                            render={({ field }) => (
                                                <TextField
                                                    sx={{ pl: 1, pr: 1, mt: 4 }}
                                                    type="text"
                                                    focusColor={themeColors.PrimaryColor}
                                                    id="iban"
                                                    fullWidth
                                                    label="IBAN {{XXXX XXXX XXXX XXXX XXXX XX}}*"
                                                    variant="outlined"
                                                    errorObject={errors?.iban}
                                                    value={iban || ""}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                        handleIbanChange(e);
                                                        field.onChange(e);
                                                    }}
                                                    ref={field.ref}
                                                    slotProps={{
                                                        input: { className: "interFonts" },
                                                        inputLabel: { shrink: true }
                                                    }}
                                                />
                                            )}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid container>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography
                                            sx={{
                                                pl: 1,
                                                pr: 1,
                                                mt: 6,
                                                fontWeight: 700,
                                                fontSize: 20,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Email und Passwort
                                        </Typography>
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            disabled
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="email"
                                            fullWidth
                                            label="Email"
                                            variant="outlined"
                                            value={userData?.email || ""}
                                            {...register("email")}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="password"
                                            focusColor={themeColors.PrimaryColor}
                                            id="newPassword"
                                            fullWidth
                                            label="Passwort aktualisieren"
                                            variant="outlined"
                                            errorObject={errors?.newPassword}
                                            autoComplete="new-password"
                                            value={userData?.newPassword || ""}
                                            {...register("newPassword", { onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="password"
                                            focusColor={themeColors.PrimaryColor}
                                            id="confirmPassword"
                                            fullWidth
                                            label="Passwort bestätigen"
                                            variant="outlined"
                                            errorObject={errors?.confirmPassword}
                                            value={userData?.confirmPassword || ""}
                                            {...register("confirmPassword", {
                                                onChange: handleChange,
                                                validate: (value) =>
                                                    value === getValues("newPassword") ||
                                                    "Passwörter stimmen nicht überein",
                                            })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid container>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography
                                            sx={{
                                                pl: 1,
                                                pr: 1,
                                                mt: 6,
                                                fontWeight: 700,
                                                fontSize: 20,
                                                lineHeight: 1.6,
                                                color: "#363F4A",
                                                fontFamily: "Metropolis",
                                                fontStyle: "normal",
                                            }}
                                        >
                                            Abrechnungsangaben
                                        </Typography>
                                    </Grid>
                                </Grid>
                                <Grid container style={{ alignItems: "center" }}>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="invoiceEmail"
                                            fullWidth
                                            label="Email für den Blindversand der Rechnung"
                                            variant="outlined"
                                            errorObject={errors?.invoiceEmail}
                                            value={userData?.invoiceEmail || ""}
                                            {...register("invoiceEmail", {
                                                required: false,
                                                pattern: {
                                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                                                    message: "Die E-Mail-Adresse sollte korrekt sein.",
                                                },
                                                onChange: handleChange
                                            })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <p
                                            className={`interFonts font-normal text-[14px] pl-2.5 ${errors?.invoiceEmail ? "pt-2" : "pt-8"
                                                }`}
                                            style={{
                                                lineHeight: "20px",
                                                color: "#6F7680",
                                            }}
                                        >
                                            <span style={{ fontWeight: 500 }}>Hinweis</span>
                                            <br /> Die Angabe einer zusätzliche Email ist optional. Wir
                                            schicken dir an diese Emailadresse alle von dir erstellen
                                            Rechnungen zu.
                                        </p>
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="number"
                                            focusColor={themeColors.PrimaryColor}
                                            id="priceForSingle"
                                            fullWidth
                                            label="€/UE Preis Einzelsupervision je Teilnehmer:in*"
                                            variant="outlined"
                                            errorObject={errors?.priceForSingle}
                                            value={userData?.priceForSingle || ""}
                                            {...register("priceForSingle", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="number"
                                            focusColor={themeColors.PrimaryColor}
                                            id="priceForGroup"
                                            fullWidth
                                            label="€/UE Preis Gruppensupervision je Teilnehmer:in*"
                                            variant="outlined"
                                            errorObject={errors?.priceForGroup}
                                            value={userData?.priceForGroup || ""}
                                            {...register("priceForGroup", { required: "Dieses Feld ist ein Pflichtfeld", onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
                                        <TextField
                                            sx={{ pl: 1, pr: 1, mt: 4 }}
                                            type="text"
                                            focusColor={themeColors.PrimaryColor}
                                            id="standardSalesTax"
                                            fullWidth
                                            label='Standard-Umsatzsteuerhinweis "Der Gesamtbetrag enthält gem. §4 Nr. 21 b) bb) UStG keine Umsatzsteuer." anpassen.'
                                            variant="outlined"
                                            errorObject={errors?.standardSalesTax}
                                            value={userData?.standardSalesTax || ""}
                                            {...register("standardSalesTax", { onChange: handleChange })}
                                            slotProps={{
                                                input: { className: "interFonts" },
                                                inputLabel: { shrink: true }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Grid container>
                                    <Grid size={12}>
                                        <Box
                                            className="pedding-0"
                                            sx={{
                                                display: "flex",
                                                flexDirection: "row",
                                                pt: 4,
                                                pl: 1,
                                                pr: 1,
                                            }}>
                                            <Button
                                                color="inherit"
                                                disabled={!dataFound}
                                                onClick={() => dataFound && router.push("/landing")}
                                                sx={{
                                                    mr: 1,
                                                    background: "#E2F2F2",
                                                    borderRadius: 28,
                                                    color: "var(--color-primary)",
                                                    width: 87,
                                                    height: 42,
                                                    "fontFamily": "Inter"
                                                }}>
                                                Zurück
                                            </Button>
                                            <Box sx={{ flex: "1 1 auto" }} />
                                            <Button
                                                type="submit"
                                                sx={{
                                                    "&:hover": {
                                                        background: "var(--color-primary)",
                                                    },
                                                    "background": "var(--color-primary)",
                                                    "borderRadius": 28,
                                                    "color": "#fff",
                                                    "width": 111,
                                                    "height": 42,
                                                    "fontFamily": "Inter"
                                                }}>
                                                Bestätigen
                                            </Button>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </div>
                        )}
                    </form>
                }
            </div>
        </div>
    );
};
export default AccountSettings;