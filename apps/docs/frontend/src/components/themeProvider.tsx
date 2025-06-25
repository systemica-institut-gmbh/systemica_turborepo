'use client';

import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import React from 'react';
import { themeColors } from '@constants/colorCodes';

const theme = createTheme({
    palette: {
        primary: {
            main: themeColors.PrimaryColor,
        },
        secondary: {
            main: "#1E9091",
        },
    },
    typography: {
        button: {
            textTransform: "none",
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    '&.whiteBtn': {
                        backgroundColor: "#FFFFFF",
                        color: themeColors.PrimaryColor,
                    },
                },
            },
        },
    },
});

interface ThemeProviderProps {
    children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </MuiThemeProvider>
    );
} 