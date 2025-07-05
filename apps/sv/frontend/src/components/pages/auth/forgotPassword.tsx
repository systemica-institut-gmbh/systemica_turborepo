'use client';

import React from 'react';
import TextField from '@ui-mui/textField';
import { useForm } from 'react-hook-form';
import { ForgotPasswordData, ForgotPasswordProps } from '@app-types/auth';

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onSubmit }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordData>();

    return (
        <div className='login-side'>
            <div className='header'>Passwort vergessen</div>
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
                </div>

                <button
                    className='text-base interFonts font-medium w-full mt-2 h-14 bg-custom-005859 cursor-pointer'
                    type='submit'
                    style={{
                        borderRadius: 28,
                        color: "#FFF",
                    }}
                >
                    Anmelden
                </button>
            </form>
        </div>
    );
};

export default ForgotPassword; 