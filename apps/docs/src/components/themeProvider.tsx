'use client';

import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import React from 'react';

const theme = createTheme({
    palette: {
        primary: {
            main: "#005859",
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
                        color: "#005859",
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