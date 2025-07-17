import React from 'react';
import { Box, Container, Stack } from '@mui/material';
import Footer from './footer';

interface LayoutContainerProps {
    children: React.ReactNode;
    showFooter?: boolean;
}

const LayoutContainer: React.FC<LayoutContainerProps> = ({ children, showFooter = true }) => {
    return (
        <Box
            className="full_wrap"
            sx={{
                width: '100%',
                backgroundColor: '#f5f5f5',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <Container
                maxWidth={false}
                sx={{
                    width: '800px',
                    backgroundColor: '#ffffff',
                }}
                className="main_table !p-0 !m-0"
            >
                <Stack spacing={0}>
                    {children}
                    {showFooter && <Footer />}
                </Stack>
            </Container>
        </Box>
    );
};

export default LayoutContainer;