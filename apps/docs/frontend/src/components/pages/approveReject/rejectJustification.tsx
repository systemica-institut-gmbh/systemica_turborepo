'use client';

import React, { useEffect, useState } from 'react';
import { Grid, Box, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useLoading } from '@context/loading.context';
import { rejectJustification } from '@services/forms.service';
import '../../../styles/action.css';
import TextField from '@ui-mui/textField';
import { themeColors } from '@constants/colorCodes';
import LayoutContainer from './layoutContainer';

interface RejectJustificationProps {
    id: string;
}

interface RejectJustificationFormData {
    justification: string;
}

const RejectJustification: React.FC<RejectJustificationProps> = ({ id }) => {
    const [display, setDisplay] = useState(false);
    const { setLoading } = useLoading();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<RejectJustificationFormData>({ mode: 'onChange' });

    useEffect(() => {
        if (id) {
            setLoading(false);
            setDisplay(true);
        }
    }, [id, setLoading]);

    const onSubmit = async (data: RejectJustificationFormData) => {
        try {
            setLoading(true);
            const response = await rejectJustification({
                id: id,
                justification: data.justification,
            });

            if (response.status === 200) {
                reset();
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

    if (!display) {
        return null;
    }

    return (
        <LayoutContainer showFooter={false}>
            {/* justification Form */}
            <Box
                className="aside10 p050"
                sx={{
                    minHeight: "100vh",
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                }}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12 }} sx={{ my: 2, pt: "50px" }}>
                            <TextField
                                rows={3}
                                multiline
                                variant="outlined"
                                fullWidth
                                id="justification"
                                label="Begründung*"
                                focusColor={themeColors.PrimaryColor}
                                {...register("justification", {
                                    required: true,
                                })}
                            />
                            {errors?.justification && (
                                <span className="validationErr ml-2">
                                    Dieses Feld ist ein Pflichtfeld
                                </span>
                            )}
                        </Grid>
                    </Grid>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12 }} sx={{ mb: 2 }}>
                            <Box
                                className="defaultlink pb20"
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            >
                                <Button
                                    type="submit"
                                    sx={{
                                        "&:hover": {
                                            background: "var(--color-primary)",
                                        },
                                        "background": "var(--color-primary)",
                                        "borderRadius": 28,
                                        "color": "#fff",
                                        "padding": "14px 52px 14px 52px",
                                        "font-size": 16
                                    }}>
                                    Einreichen
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </form>
            </Box>
        </LayoutContainer>
    );
};

export default RejectJustification;
