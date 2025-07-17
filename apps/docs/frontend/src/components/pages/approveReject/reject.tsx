'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { toast } from 'react-hot-toast';
import { useLoading } from '@context/loading.context';
import { reject } from '@services/forms.service';
import '../../../styles/action.css';
import Image from 'next/image';
import LayoutContainer from './layoutContainer';

interface RejectProps {
    id: string;
}

const Reject: React.FC<RejectProps> = ({ id }) => {
    const [display, setDisplay] = useState(false);
    const dataFetchedRef = useRef(false);
    const { setLoading } = useLoading();

    useEffect(() => {
        const rejectForm = async () => {
            try {
                setLoading(true);
                const response = await reject(id);

                if (response.status === 200) {
                    setDisplay(true);
                    toast.success('Die Freigabe wurde abgelehnt.');
                } else {
                    toast.error('Ein Fehler ist aufgetreten.');
                }
            } catch {
                toast.error('Ein Fehler ist aufgetreten.');
            } finally {
                setLoading(false);
            }
        };

        if (id && !dataFetchedRef.current) {
            dataFetchedRef.current = true;
            rejectForm();
        }
    }, [id, setLoading]);

    if (!display) {
        return null;
    }

    return (
        <LayoutContainer>
            {/* Header with Image */}
            <Box sx={{ backgroundColor: '#f8f9fa' }} className="p050">
                <Stack spacing={0} alignItems="center">
                    <Box className="pt20">
                        <Image
                            className="full_img mw339"
                            src="/home.png"
                            width="339"
                            height="339"
                            style={{ border: 0 }}
                            alt="Systemica Docs"
                        />
                    </Box>
                </Stack>
            </Box>

            {/* Rejection Message */}
            <Box className="aside10 p050">
                <Typography
                    className="defaultlink Danke"
                    align="center"
                    variant="h4"
                >
                    Abgelehnt
                </Typography>
            </Box>
        </LayoutContainer>
    );
};

export default Reject;