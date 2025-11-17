"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TextField from "@ui-mui/textField";
import Checkbox from "@ui-mui/checkbox";
import Button from "@ui-mui/button";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { LoginFormData } from "@app-types/forms";
import { verifyPassword } from "@services/auth.service";

const Login: React.FC = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>();

    const [passwordError, setPasswordError] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const router = useRouter();

    const onSubmit = async (data: LoginFormData) => {
        setPasswordError(null);
        setIsSubmitted(true);
        try {
            const result = await verifyPassword(data.password);
            if (!result.success) {
                setPasswordError(result.message || "Falsches Passwort");
                return;
            } else {
                localStorage.setItem("systemica-loggedin", "true");
                router.push("/forms");
            }
        } catch (error) {
            console.error("Login error", error);
            setPasswordError("Falsches Passwort" as string);
        } finally {
            setIsSubmitted(false);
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
                                error={Boolean(passwordError) || !!errors?.password}
                                errorObject={errors?.password}
                                errorText={passwordError || undefined}
                                {...register("password", { required: "Dieses Feld ist ein Pflichtfeld" })}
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
                        disabled={isSubmitted}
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
