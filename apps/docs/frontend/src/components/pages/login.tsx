"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TextField from "@ui-mui/textField";
import Checkbox from "@ui-mui/checkbox";
import Button from "@ui-mui/button";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { LoginFormData } from "@app-types/forms";

const Login: React.FC = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>();

    const [passwordError, setPasswordError] = useState(false);
    const router = useRouter();

    const checkPassword = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const defaultPassword = process.env.NEXT_PUBLIC_DEFAULT_PASSWORD || null;
        if (defaultPassword) {
            // If default password is set, validate against it
            setPasswordError(e?.target?.value !== defaultPassword);
        } else {
            // If no default password is set, any non-empty password is valid
            setPasswordError(!e?.target?.value || e?.target?.value.trim() === "");
        }
    };

    const onSubmit = () => {
        if (!passwordError) {
            localStorage.setItem("systemica-loggedin", "true");
            router.push("/forms");
        }
    };

    return (
        <div className="landing-page-login-wrapper bg-f8f8f8 flex w-full flex-col items-center">
            <div className="login-side">
                <div className="header">Anmelden</div>
                <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
                    <div id="credentials">
                        <div className="input-group">
                            <TextField
                                type="text"
                                id="password"
                                label="Zugangscode"
                                variant="outlined"
                                fullWidth
                                focusColor="#44A6A7"
                                errorObject={errors?.password}
                                errorText={passwordError ? "Falsches Passwort" : undefined}
                                {...register("password", { required: "Dieses Feld ist ein Pflichtfeld" })}
                                onBlur={checkPassword}
                            />
                        </div>
                    </div>
                    <div className="input-group">
                        <Checkbox
                            label={
                                <>
                                    <span
                                        style={{
                                            fontSize: 12,
                                            fontWeight: 400,
                                            color: "#6F7680",
                                        }}
                                    >
                                        {"Ich bin mir bewusst, dass Falschangaben"}
                                    </span>
                                    <Link
                                        href="/"
                                        style={{
                                            fontSize: 12,
                                            fontWeight: 400,
                                            color: "#1E9091",
                                            pointerEvents: "none",
                                        }}
                                    >
                                        {" strafrechtliche Konsequenzen "}
                                    </Link>
                                    <span
                                        style={{
                                            fontSize: 12,
                                            fontWeight: 400,
                                            color: "#6F7680",
                                        }}
                                    >
                                        {"nach sich ziehen können."}
                                    </span>
                                </>
                            }
                            errorObject={errors.terms_use}
                            {...register("terms_use", { required: "Dieses Feld ist ein Pflichtfeld" })}
                        />
                    </div>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{
                            marginTop: "2rem",
                        }}
                    >
                        Bestätigen
                    </Button>
                </form>
            </div>

            <div id="login-alert"></div>
        </div>
    );
};

export default Login;
