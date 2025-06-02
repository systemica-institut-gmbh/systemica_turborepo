'use client';

import React from 'react';
import { TextField as MuiTextField } from '@mui/material';

// React Hook Form error structure - flexible interface
interface FieldError {
    type?: string;
    message?: string;
    ref?: any; // More flexible ref type
}

interface CustomTextFieldProps extends React.ComponentProps<typeof MuiTextField> {
    errorText?: string;        // Custom error message (highest priority)
    errorObject?: FieldError;  // React Hook Form error object
}

export function TextField({
    variant = 'outlined',
    fullWidth = true,
    size = 'medium',
    error = false,
    helperText,
    errorText,
    errorObject,
    sx,
    ...props
}: CustomTextFieldProps) {
    // Determine error state - if errorObject exists, we're in error state
    const isError = error || !!errorObject;

    // Priority: errorText > errorObject.message > helperText
    const displayHelperText = isError
        ? (errorText || errorObject?.message || helperText)
        : helperText;

    // Default styling for consistent colors across all TextFields
    const defaultSx = {
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: isError ? '#ef0303' : '#44A6A7', // Red for error, teal for normal
        },
        '& .MuiInputLabel-root.Mui-focused': {
            color: isError ? '#ef0303' : '#44A6A7', // Red for error, teal for normal
        },
        '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline': {
            borderColor: '#ef0303', // Error border color
        },
        '& .MuiInputLabel-root.Mui-error': {
            color: '#ef0303', // Error label color
        },
        '& .MuiFormHelperText-root.Mui-error': {
            color: '#ef0303', // Error helper text color
            fontSize: '14px',
            marginTop: '0px',
            marginLeft: '10px',
        },
        '& .MuiFormHelperText-root': {
            fontSize: '14px',
            marginTop: '0px',
            marginLeft: '10px',
        },
        // Merge with any custom sx passed in
        ...sx,
    };

    return (
        <MuiTextField
            variant={variant}
            fullWidth={fullWidth}
            size={size}
            error={isError}
            helperText={displayHelperText}
            sx={defaultSx}
            {...props}
        />
    );
} 