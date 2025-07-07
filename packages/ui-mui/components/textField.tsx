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
    focusColor?: string;       // Custom focus color (like CssTextField)
}

const TextField: React.FC<CustomTextFieldProps> = ({
    variant = 'outlined',
    fullWidth = true,
    size = 'medium',
    error = false,
    helperText,
    errorText,
    errorObject,
    focusColor,
    sx,
    ...props
}) => {
    // Determine error state - if errorObject exists, we're in error state
    const isError = error || !!errorObject;

    // Priority: errorText > errorObject.message > helperText
    const displayHelperText = isError
        ? (errorText || errorObject?.message || helperText)
        : helperText;

    // Use custom focusColor if provided, otherwise use default colors
    const normalFocusColor = focusColor || '#44A6A7';
    const errorColor = 'var(--color-text-error)';

    // Enhanced styling that supports both CssTextField-like behavior and default behavior
    const defaultSx = {
        // Input label when focused (normal state)
        '& .MuiInputLabel-root.Mui-focused': {
            color: isError ? errorColor : normalFocusColor,
        },

        // Input label when in error state
        '& .MuiInputLabel-root.Mui-error': {
            color: "#0009",
        },

        // Focused color for input with variant='standard'
        '& .MuiInput-underline:after': {
            borderBottomColor: isError ? errorColor : normalFocusColor,
        },

        // Focused color for input with variant='filled'
        '& .MuiFilledInput-underline:after': {
            borderBottomColor: isError ? errorColor : normalFocusColor,
        },

        // Focused color for input with variant='outlined' (normal state)
        '& .MuiOutlinedInput-root': {
            '&.Mui-focused fieldset': {
                borderColor: isError ? errorColor : normalFocusColor,
            },
        },

        // Error state styling for outlined variant
        '& .MuiOutlinedInput-root.Mui-error': {
            '& fieldset': {
                borderColor: "#0000003b",
            },
            '&:hover fieldset': {
                borderColor: "#0000003b",
            },
            '&.Mui-focused fieldset': {
                borderColor: normalFocusColor,
            },
        },

        // Helper text styling
        '& .MuiFormHelperText-root.Mui-error': {
            color: errorColor,
            fontSize: '14px',
            marginTop: '4px',
            marginLeft: '10px',
        },
        '& .MuiFormHelperText-root': {
            fontSize: '14px',
            marginTop: '4px',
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
};

export default TextField; 