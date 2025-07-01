'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import TextField from '@ui-mui/textField';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../../context/auth.context';
import { useLoading } from '@context/loading.context';
import { LoginFormData, LoginProps } from '@app-types/auth';

const Login: React.FC<LoginProps> = ({ onSubmit }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>();

    const { dispatch } = useAuth();
    const { loading } = useLoading();
    const router = useRouter();

    return (
        <div className='login-side'>
            <div className='header'>Anmelden</div>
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

                    <div className='text-lg w-full text-right -mt-3 font-normal login-btn'>
                        <a
                            style={{
                                color: "#8E959D",
                                textDecoration: "none",
                                cursor: "pointer",
                                fontWeight: 400
                            }}
                            onClick={() => {
                                router.push("/forgot-password");
                                dispatch({
                                    type: "UPDATE_CLICK",
                                    payload: {
                                        isRegisterClicked: false,
                                        isForgotClicked: true,
                                    },
                                });
                            }}
                        >
                            Passwort vergessen?
                        </a>
                    </div>
                </div>

                <button
                    className='text-base font-medium w-full mt-7 h-14 bg-custom-005859'
                    type='submit'
                    style={{
                        borderRadius: 28,
                        color: "#FFF",
                    }}
                    disabled={loading}
                >
                    {loading ? "Wird geladen..." : "Bestätigen"}
                </button>
            </form>
        </div>
    );
};

export default Login; 