'use client';

import React from 'react';
import TextField from '@ui-mui/textField';
import { useForm } from 'react-hook-form';

interface ResetPasswordForm {
    password: string;
    confirmPassword: string;
}

export interface ResetPasswordProps {
    onSubmit: (data: ResetPasswordForm) => void;
    loading: boolean;
}

const ResetPassword: React.FC<ResetPasswordProps> = ({ onSubmit, loading }) => {
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
    } = useForm<ResetPasswordForm>();

    return (
        <div className='login-side'>
            <div className='header'>Passwort ändern</div>
            <form id='login-form' onSubmit={handleSubmit(onSubmit)}>
                <div id='credentials'>
                    <div className='input-group'>
                        <TextField
                            type='password'
                            focusColor='#005859'
                            id='password'
                            label='Passwort aktualisieren'
                            variant='outlined'
                            errorObject={errors?.password}
                            {...register('password', { required: 'Dieses Feld ist ein Pflichtfeld' })}
                        />
                    </div>
                    <div className='input-group'>
                        <TextField
                            type='password'
                            focusColor='#005859'
                            id='confirmPassword'
                            label='Passwort bestätigen'
                            variant='outlined'
                            errorObject={errors?.confirmPassword}
                            {...register('confirmPassword', {
                                required: 'Dieses Feld ist ein Pflichtfeld.',
                                validate: (value) =>
                                    value === getValues('password') ||
                                    'Passwörter stimmen nicht überein',
                            })}
                        />
                    </div>
                </div>
                <button
                    className='text-base interFonts font-medium w-full mt-2 h-14 bg-custom-005859 cursor-pointer'
                    type='submit'
                    disabled={loading}
                    style={{
                        borderRadius: 28,
                        color: '#FFF',
                    }}
                >
                    {loading ? 'Aktualisieren...' : 'Aktualisieren'}
                </button>
            </form>
        </div>
    );
};

export default ResetPassword; 