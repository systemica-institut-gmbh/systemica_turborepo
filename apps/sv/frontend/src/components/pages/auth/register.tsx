'use client';

import React from 'react';
import TextField from '@ui-mui/textField';
import Checkbox from '@ui-mui/checkbox';
import { useForm } from 'react-hook-form';
import { GENERIC_CODE } from '@constants/index';
import Link from 'next/link';
import { RegisterFormData, RegisterProps } from '@app-types/auth';

const Register: React.FC<RegisterProps> = ({ onSubmit, loading }) => {
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
    } = useForm<RegisterFormData>();

    return (
        <div className='login-side'>
            <div className='header'>Registrieren</div>
            <form id='login-form' onSubmit={handleSubmit(onSubmit)}>
                <div id='credentials'>
                    <div className='input-group'>
                        <TextField
                            type='text'
                            focusColor='#44A6A7'
                            id='email'
                            label='E-Mail Adresse'
                            variant='outlined'
                            errorObject={errors?.email}
                            {...register("email", {
                                required: "Dieses Feld ist ein Pflichtfeld.",
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                                    message: "Die E-Mail-Adresse sollte korrekt sein.",
                                },
                            })}
                        />
                    </div>

                    <div className='input-group'>
                        <TextField
                            type='password'
                            focusColor='#44A6A7'
                            id='password'
                            label='Passwort'
                            variant='outlined'
                            errorObject={errors?.password}
                            {...register("password", {
                                required: "Dieses Feld ist ein Pflichtfeld.",
                            })}
                        />
                    </div>

                    <div className='input-group'>
                        <TextField
                            type='password'
                            focusColor='#44A6A7'
                            id='confirmPassword'
                            label='Passwort wiederholen'
                            variant='outlined'
                            errorObject={errors?.confirmPassword}
                            {...register("confirmPassword", {
                                required: "Dieses Feld ist ein Pflichtfeld.",
                                validate: (value) =>
                                    value === getValues("password") ||
                                    "Passwörter stimmen nicht überein",
                            })}
                        />
                    </div>

                    <div className='input-group' style={{ marginBottom: 12 }}>
                        <TextField
                            type='text'
                            focusColor='#44A6A7'
                            id='code'
                            label='Code'
                            variant='outlined'
                            errorObject={errors?.code}
                            {...register("code", {
                                required: "Dieses Feld ist ein Pflichtfeld.",
                                pattern: {
                                    value: new RegExp(`^${GENERIC_CODE}$`),
                                    message:
                                        "Bitte geben Sie den aktuellen Registrierungscode ein.",
                                },
                            })}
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
                                        href='https://systemica-ambulanz.de/datenschutzerklarung'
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
                        />
                    </div>
                </div>

                <button
                    className='text-base interFonts font-medium w-full mt-2 h-14 bg-custom-005859'
                    type='submit'
                    disabled={loading}
                    style={{
                        borderRadius: 28,
                        color: "#FFF",
                    }}
                >
                    {loading ? "Wird registriert..." : "Registrieren"}
                </button>
            </form>
        </div>
    );
};

export default Register; 