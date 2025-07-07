'use client';

import React from 'react';
import { Checkbox as MuiCheckbox, FormControlLabel, FormHelperText, Box } from '@mui/material';

// React Hook Form error structure - flexible interface
interface FieldError {
    type?: string;
    message?: string;
    ref?: any;
}

interface CustomCheckboxProps extends React.ComponentProps<typeof MuiCheckbox> {
    label?: React.ReactNode;       // Label text or component
    error?: boolean;               // Error state
    errorText?: string;            // Custom error message (highest priority)
    errorObject?: FieldError;      // React Hook Form error object
    helperText?: string;           // Helper text when no error
}

const Checkbox: React.FC<CustomCheckboxProps> = ({
    label,
    error = false,
    errorText,
    errorObject,
    helperText,
    sx,
    ...props
}) => {
    // Determine error state
    const isError = error || !!errorObject;

    // Priority: errorText > errorObject.message > helperText
    const displayHelperText = isError
        ? (errorText || errorObject?.message)
        : helperText;

    // Default styling for consistent colors
    const defaultSx = {
        '& .MuiSvgIcon-root': {
            fontSize: 28
        },
        '&.Mui-checked': {
            color: isError ? 'var(--color-text-error)' : '#1e9091',
        },
        '&.Mui-error': {
            color: 'var(--color-text-error)',
        },
        '&:hover': {
            backgroundColor: isError ? 'rgba(239, 3, 3, 0.04)' : 'rgba(68, 166, 167, 0.04)',
        },
        // Merge with any custom sx passed in
        ...sx,
    };

    const checkbox = (
        <MuiCheckbox
            sx={defaultSx}
            {...props}
        />
    );

    // If no label, return just the checkbox
    if (!label) {
        return (
            <Box>
                {checkbox}
                {displayHelperText && (
                    <FormHelperText
                        error={isError}
                        sx={{
                            fontSize: '14px',
                            marginTop: '0px',
                            marginLeft: '10px',
                            color: isError ? 'var(--color-text-error)' : 'inherit',
                        }}
                    >
                        {displayHelperText}
                    </FormHelperText>
                )}
            </Box>
        );
    }

    // Return with label
    return (
        <Box>
            <FormControlLabel
                control={checkbox}
                label={label}
                sx={{
                    marginRight: 0,
                    '& .MuiFormControlLabel-label': {
                        fontSize: '14px',
                        color: isError ? 'var(--color-text-error)' : 'inherit',
                    },
                }}
            />
            {displayHelperText && (
                <FormHelperText
                    error={isError}
                    sx={{
                        fontSize: '14px',
                        marginTop: '0px',
                        marginLeft: '10px',
                        color: isError ? 'var(--color-text-error)' : 'inherit',
                    }}
                >
                    {displayHelperText}
                </FormHelperText>
            )}
        </Box>
    );
};

export default Checkbox; 