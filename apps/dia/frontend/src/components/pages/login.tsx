'use client';

import React from "react";
import { useForm, FieldValues } from "react-hook-form";
import { useRouter } from "next/navigation";
import TextField from "@ui-mui/textField";
import {
    Button,
    Tooltip,
    Typography,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import { useAuth } from "@context/auth.context";
import Link from "next/link";
import Checkbox from '@ui-mui/checkbox';

interface LoginFormData extends FieldValues {
    email: string;
    parient_code: string;
    password: string;
    password_terms_of_use: boolean;
    datenschutz_terms_of_use: boolean;
}

const passwordErrorMessage = "pattern_error";

const Login = React.memo(() => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>();

    const { dispatch } = useAuth();
    const router = useRouter();

    const onSubmit = (data: LoginFormData) => {
        localStorage.setItem("dia-loggedin", "true");
        localStorage.setItem("dia-user-data", JSON.stringify(data));
        dispatch({
            type: "LOGIN",
            payload: { isLoggedin: true },
        });
        router.push("/steps");
    };

    const getPasswordErrorMessage = () => {
        if (errors?.password?.type === "pattern") {
            return (
                <div className="validationErr pt-3">
                    Ihr Passwort muss folgende Kriterien erfüllen:
                    <ul
                        style={{
                            paddingLeft: "20px",
                            listStyle: "disc",
                        }}
                    >
                        <li>mindestens einen Kleinbuchstaben (a-z)</li>
                        <li>mindestens einen Großbuchstaben (A-Z)</li>
                        <li>mindestens eine Zahl (0-9)</li>
                        <li>mindestens ein Sonderzeichen (@, $, !, %, *, ?, &)</li>
                        <li>eine Gesamtlänge von mindestens 8 Zeichen</li>
                    </ul>
                </div>
            );
        }
        return errors?.password?.message;
    };

    const formatErrorMessage = (error: any) => {
        if (error?.type === "pattern" && error?.message === "pattern_error") {
            return getPasswordErrorMessage();
        }
        return error?.message;
    };

    return (
        <div className="landing-page-login-wrapper w-full flex flex-col items-center bg-f8f8f8">
            <div className="login-side">
                <div className="header">Weitere Angaben</div>
                <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
                    <div id="credentials">
                        <div className="input-group">
                            <TextField
                                {...register("email", {
                                    required: "Dieses Feld ist ein Pflichtfeld.",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                                        message: "Die E-Mail-Adresse sollte korrekt sein.",
                                    },
                                })}
                                name="email"
                                type="text"
                                focusColor="#44A6A7"
                                id="email"
                                label="Email-Adresse Ihrer Behandler:in"
                                variant="outlined"
                                error={!!errors.email}
                                errorObject={errors.email}
                                sx={{
                                    '& .MuiFormHelperText-root': {
                                        marginRight: '0px'
                                    }
                                }}
                                slotProps={{
                                    input: { className: "interFonts" },
                                }}
                            />
                        </div>

                        <div
                            className="input-group"
                            style={{
                                flexDirection: "unset",
                                alignItems: "center",
                                display: "inline-grid",
                            }}
                        >
                            <TextField
                                {...register("parient_code", {
                                    required: "Dieses Feld ist ein Pflichtfeld.",
                                    pattern: {
                                        value: /^[A-Z]{2}(0[1-9]|[1-2][0-9]|3[0-1])(0[1-9]|1[0-2])[0-9]{2}[1-9]?[A-Z]?$/,
                                        message: "Die Chiffre für Patient:innen muss einem festgelegten Format folgen. Bitte beachten Sie hierzu den von uns bereitgestellten Hinweis. Für Gerold Mustermann, geboren am 06.11.2001, wäre die Chiffre: MG061101.",
                                    },
                                })}
                                name="parient_code"
                                type="text"
                                focusColor="#44A6A7"
                                id="parient_code"
                                label="Ihre Patient:innenchiffre"
                                variant="outlined"
                                error={!!errors.parient_code}
                                errorObject={errors.parient_code}
                                sx={{
                                    flexGrow: 1,
                                    '& .MuiFormHelperText-root': {
                                        marginRight: '0px'
                                    }
                                }}
                                slotProps={{
                                    input: {
                                        className: "pr-1.5 interFonts",
                                        endAdornment: (
                                            <Tooltip
                                                title={
                                                    <Typography style={{ fontSize: "14px" }}>
                                                        Ihre Chiffre setzt sich aus den ersten Buchstaben
                                                        Ihres Nachnamens und Ihres Vornamens sowie Ihrem
                                                        Geburtsdatum zusammen. Sollten Sie{" "}
                                                        <b>Lotte Mustermann</b> heißen und am
                                                        <b> 06.11.2001</b> geboren sein, lautet Ihre Chiffre{" "}
                                                        <b>ML061101</b>.
                                                    </Typography>
                                                }
                                                placement="right"
                                                enterTouchDelay={5}
                                                sx={{ paddingRight: "3px" }}
                                            >
                                                <InfoIcon
                                                    style={{
                                                        verticalAlign: "middle",
                                                        color: "#1E9091",
                                                        cursor: "pointer",
                                                    }}
                                                />
                                            </Tooltip>
                                        )
                                    }
                                }}
                            />
                        </div>

                        <div className="input-group">
                            <TextField
                                {...register("password", {
                                    required: "Dieses Feld ist ein Pflichtfeld.",
                                    pattern: {
                                        value: /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/,
                                        message: passwordErrorMessage
                                    },
                                })}
                                name="password"
                                type="password"
                                focusColor="#44A6A7"
                                id="password"
                                label="Passwort zum Entschlüsseln"
                                variant="outlined"
                                error={!!errors.password}
                                errorObject={{
                                    ...errors.password,
                                    message: formatErrorMessage(errors.password)
                                }}
                                sx={{
                                    '& .MuiFormHelperText-root': {
                                        marginRight: '0px'
                                    }
                                }}
                                slotProps={{
                                    input: { className: "interFonts" },
                                }}
                            />
                        </div>

                        <div className="input-group">
                            <Checkbox
                                label={
                                    <>
                                        <span
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 400,
                                                color: '#6F7680',
                                                fontFamily: "Inter"
                                            }}
                                        >
                                            {"Ich habe mir das"}
                                        </span>
                                        <Link
                                            href="/"
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 400,
                                                color: '#1E9091',
                                                pointerEvents: 'none',
                                                fontFamily: "Inter"
                                            }}
                                        >
                                            {" Passwort zum Entschlüsseln "}
                                        </Link>
                                        <span
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 400,
                                                color: '#6F7680',
                                                fontFamily: "Inter"
                                            }}
                                        >
                                            notiert und sicher aufbewahrt. Ich werde dieses meiner Behandler:in separat mitteilen, damit Sie den verschlüsselten Befund öffnen kann.
                                        </span>
                                    </>
                                }
                                errorObject={errors.password_terms_of_use}
                                {...register('password_terms_of_use', { required: "Dieses Feld ist ein Pflichtfeld" })}
                                sx={{
                                    paddingTop: '0px',
                                    marginTop: "-2px",
                                    '& .MuiFormControlLabel-label': {
                                        fontFamily: "Inter"
                                    }
                                }}
                            />
                        </div>

                        <div className="input-group">
                            <Checkbox
                                label={
                                    <>
                                        <span
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 400,
                                                color: '#6F7680',
                                                fontFamily: "Inter"
                                            }}
                                        >
                                            {"Ich akzeptiere die"}
                                        </span>
                                        <Link
                                            href="https://systemica-ambulanz.de/datenschutzerklarung"
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 400,
                                                color: '#1E9091',
                                                pointerEvents: 'none',
                                                fontFamily: "Inter"
                                            }}
                                        >
                                            {" Datenschutzbestimmungen."}
                                        </Link>
                                    </>
                                }
                                errorObject={errors.datenschutz_terms_of_use}
                                {...register('datenschutz_terms_of_use', { required: "Dieses Feld ist ein Pflichtfeld" })}
                                sx={{
                                    paddingTop: '0px',
                                    marginTop: "-2px",
                                    '& .MuiFormControlLabel-label': {
                                        fontFamily: "Inter"
                                    }
                                }}
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{
                            height: 56,
                            textTransform: "none",
                            fontSize: "16px",
                            fontWeight: 500,
                            borderRadius: 28,
                            width: "100%",
                            lineHeight: 2,
                            fontFamily: "Inter",
                            fontStyle: "normal",
                        }}
                    >
                        Bestätigen
                    </Button>
                </form>
            </div>
        </div>
    );
});

Login.displayName = "Login";

export default Login;