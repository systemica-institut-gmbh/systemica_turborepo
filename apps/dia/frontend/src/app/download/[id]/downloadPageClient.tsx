"use client";

import React, { useEffect, useState } from "react";
import { Button, Checkbox, FormControlLabel } from "@mui/material";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import CssTextField from "@components/common/cssTextField";
import axiosInstance from "@utils/axiosInstance";

const DownloadPageClient = React.memo(({ id }: { id: string }) => {
    const [first, setFirst] = useState(true);
    const [documentData, setDocumentData] = useState<any>(null);
    const [isChecked, setIsChecked] = useState(false);

    useEffect(() => {
        if (id) {
            async function fetchData() {
                try {
                    const responseData = await axiosInstance.get(`/getFileById/${id}`);
                    setDocumentData(responseData.data);
                } catch {
                    setFirst(false);
                }
            }
            fetchData();
        }
    }, [id]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data: any) => {
        try {
            const response = await axiosInstance.post(`/download/${id}`, data);
            console.log('response', response)
            const responseData = response.data;
            const link = document.createElement("a");
            link.href =
                "data:application/pdf;base64," + responseData?.data?.base64File;
            link.setAttribute("download", responseData?.data?.fileName);
            link.setAttribute("target", "_blank");
            document.body.appendChild(link);
            link.click();
            if (link.parentNode) {
                link.parentNode.removeChild(link);
            }
            reset();
            setIsChecked(false);
        } catch (error: any) {
            const errorMsg = error?.response?.data?.message || "Unbekannter Fehler";
            toast.error(errorMsg);
        }
    };

    return (
        <>
            {documentData?.data ? (
                <div className='landing-page-login-wrapper download-page w-full flex flex-col items-center bg-f8f8f8'>
                    <div className='login-side'>
                        <div className='header'>Passwort</div>
                        <form id='login-form' onSubmit={handleSubmit(onSubmit)}>
                            <div id='credentials'>
                                <div className='input-group'>
                                    <CssTextField
                                        className='w-full'
                                        type='password'
                                        id='password'
                                        label='Passwort zum Entschlüsseln'
                                        variant='outlined'
                                        inputProps={{
                                            className: "interFonts",
                                        }}
                                        {...register("password", {
                                            required: "Dieses Feld ist ein Pflichtfeld.",
                                        })}
                                        error={!!errors.password}
                                    />
                                    {errors?.password?.type === "required" && (
                                        <div className='validationErr pt-3'>
                                            {errors.password.message ? String(errors.password.message) : null}
                                        </div>
                                    )}
                                </div>

                                <div className='input-group'>
                                    <FormControlLabel
                                        sx={{ marginRight: 0, paddingBottom: 1 }}
                                        control={
                                            <Checkbox
                                                checked={isChecked}
                                                color='primary'
                                                sx={{
                                                    "& .MuiSvgIcon-root": { fontSize: 28 },
                                                }}
                                                {...register("password_terms_of_use", {
                                                    required: true,
                                                })}
                                                onChange={(e) => setIsChecked(e?.target?.checked)}
                                            />
                                        }
                                        label={
                                            <>
                                                <span
                                                    style={{
                                                        fontSize: 12,
                                                        fontWeight: 400,
                                                        color: "#6F7680",
                                                        fontFamily: "Inter",
                                                    }}
                                                >
                                                    Ich bin mir der Sensibilität der Daten bewusst und
                                                    sichere den Datenschutz zu.
                                                </span>
                                            </>
                                        }
                                    />
                                    {errors.password_terms_of_use && (
                                        <span className='validationErr'>
                                            Dieses Feld ist ein Pflichtfeld.
                                        </span>
                                    )}
                                </div>
                            </div>

                            <Button
                                type='submit'
                                variant='contained'
                                color='primary'
                                sx={{
                                    width: "100%",
                                    borderRadius: 28,
                                    fontWeight: 500,
                                    fontSize: 16,
                                    lineHeight: 2,
                                    fontFamily: "Inter",
                                    fontStyle: "normal",
                                    height: 56,
                                }}
                            >
                                Fortfahren
                            </Button>
                        </form>
                    </div>
                </div>
            ) : (
                !documentData?.data &&
                !first && (
                    <>
                        <div className='landing-page-login-wrapper download-page flex items-center justify-center bg-f8f8f8 download-pagefonts metropolisFonts'>
                            404
                        </div>
                    </>
                )
            )}
        </>
    );
});

DownloadPageClient.displayName = "DownloadPageClient";

export default DownloadPageClient; 