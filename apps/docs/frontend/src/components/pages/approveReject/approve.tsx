'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { toast } from 'react-hot-toast';
import { useLoading } from '@context/loading.context';
import { approve } from '@services/forms.service';
import '../../../styles/action.css';
import Image from 'next/image';
import LayoutContainer from './layoutContainer';

interface ApproveProps {
    id: string;
}

const Approve: React.FC<ApproveProps> = ({ id }) => {
    const [display, setDisplay] = useState(false);
    const dataFetchedRef = useRef(false);
    const { setLoading } = useLoading();

    useEffect(() => {
        const approveForm = async () => {
            try {
                setLoading(true);
                const response = await approve(id);

                if (response.status === 200) {
                    setDisplay(true);
                    toast.success('Die Freigabe wurde erteilt.');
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
            approveForm();
        }
    }, [id, setLoading]);

    if (!display) {
        return null;
    }

    return (
        <LayoutContainer>
            {/* Header with Approval Status */}
            <Box sx={{ backgroundColor: '#f8f9fa' }} className="p050">
                <Stack spacing={0} alignItems="center">
                    <Typography
                        className="defaultlink Genehmigt"
                        align="center"
                        variant="h4"
                    >
                        Genehmigt
                    </Typography>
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

            {/* Thank You Message */}
            <Box className="aside10 p050">
                <Typography
                    className="defaultlink Danke"
                    align="center"
                    variant="h4"
                >
                    Danke
                </Typography>
            </Box>
        </LayoutContainer>
    );
};

export default Approve;