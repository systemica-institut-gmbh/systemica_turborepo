'use client';

import React from 'react';
import { Button as MuiButton } from '@mui/material';

interface CustomButtonProps extends React.ComponentProps<typeof MuiButton> {
    // All MUI Button props are inherited, no custom props needed for now
}

const Button: React.FC<CustomButtonProps> = ({
    variant = 'contained',
    color = 'primary',
    fullWidth = false,
    size = 'medium',
    sx,
    ...props
}) => {
    // Default styling for consistent look and feel
    const defaultSx = {
        borderRadius: 28,
        fontWeight: 500,
        fontSize: 16,
        lineHeight: 2,
        fontFamily: 'Inter',
        fontStyle: 'normal',
        textTransform: 'none' as const,
        height: variant === 'contained' ? 56 : 'auto',

        // Primary variant styling
        ...(variant === 'contained' && color === 'primary' && {
            backgroundColor: '#005859',
            '&:hover': {
                backgroundColor: '#004445',
            },
            '&:focus': {
                backgroundColor: '#004445',
                boxShadow: '0 0 0 2px rgba(0, 88, 89, 0.2)',
            },
        }),

        // Secondary variant styling
        ...(variant === 'contained' && color === 'secondary' && {
            backgroundColor: '#1E9091',
            '&:hover': {
                backgroundColor: '#178384',
            },
            '&:focus': {
                backgroundColor: '#178384',
                boxShadow: '0 0 0 2px rgba(30, 144, 145, 0.2)',
            },
        }),

        // White button styling (custom class)
        '&.whiteBtn': {
            backgroundColor: '#FFFFFF',
            color: '#005859',
            border: '1px solid #005859',
            '&:hover': {
                backgroundColor: '#f5f5f5',
                borderColor: '#004445',
            },
        },

        // Outlined variant styling
        ...(variant === 'outlined' && color === 'primary' && {
            borderColor: '#005859',
            color: '#005859',
            '&:hover': {
                borderColor: '#004445',
                backgroundColor: 'rgba(0, 88, 89, 0.04)',
            },
        }),

        // Text variant styling
        ...(variant === 'text' && color === 'primary' && {
            color: '#005859',
            '&:hover': {
                backgroundColor: 'rgba(0, 88, 89, 0.04)',
            },
        }),

        // Disabled styling
        '&.Mui-disabled': {
            backgroundColor: '#f5f5f5',
            color: '#9e9e9e',
            borderColor: '#e0e0e0',
        },

        // Merge with any custom sx passed in
        ...sx,
    };

    return (
        <MuiButton
            variant={variant}
            color={color}
            fullWidth={fullWidth}
            size={size}
            sx={defaultSx}
            {...props}
        />
    );
};

export default Button; 