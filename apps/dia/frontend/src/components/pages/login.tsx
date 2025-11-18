"use client";

import React from "react";
import { useForm, FieldValues } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button, Tooltip, Typography } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import { useAuth } from "@context/auth.context";
import TextField from "@ui-mui/textField";

interface LoginFormData extends FieldValues {
    patientCode: string;
}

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

    return (
        <div className="landing-page-login-wrapper bg-f8f8f8 flex w-full flex-col items-center">
            <div className="login-side">
                <div className="header">Ihre Chiffre</div>
                <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
                    <div id="credentials">
                        <div
                            className="input-group"
                            style={{
                                flexDirection: "unset",
                                alignItems: "center",
                                display: "inline-grid",
                            }}
                        >
                            <TextField
                                {...register("patientCode", {
                                    required: "Dieses Feld ist ein Pflichtfeld.",
                                    pattern: {
                                        value: /^[A-Z]{2}(0[1-9]|[1-2][0-9]|3[0-1])(0[1-9]|1[0-2])[0-9]{2}[1-9]?[A-Z]?$/,
                                        message:
                                            "Die Chiffre für Patient:innen muss einem festgelegten Format folgen. Bitte beachten Sie hierzu den von uns bereitgestellten Hinweis. Für Gerold Mustermann, geboren am 06.11.2001, wäre die Chiffre: MG061101.",
                                    },
                                })}
                                name="patientCode"
                                type="text"
                                focusColor="#44A6A7"
                                id="patientCode"
                                label="Ihre Patient:innenchiffre"
                                variant="outlined"
                                error={!!errors.patientCode}
                                errorObject={errors.patientCode}
                                sx={{
                                    flexGrow: 1,
                                    "& .MuiFormHelperText-root": {
                                        marginRight: "0px",
                                    },
                                }}
                                slotProps={{
                                    input: {
                                        className: "pr-1.5 interFonts",
                                        endAdornment: (
                                            <Tooltip
                                                title={
                                                    <Typography style={{ fontSize: "14px" }}>
                                                        Ihre Chiffre setzt sich aus den ersten Buchstaben Ihres
                                                        Nachnamens und Ihres Vornamens sowie Ihrem Geburtsdatum
                                                        zusammen. Sollten Sie <b>Lotte Mustermann</b> heißen und am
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
                                        ),
                                    },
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
