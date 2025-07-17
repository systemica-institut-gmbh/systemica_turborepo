import React from 'react';
import { Box, Stack, Typography, Link as MuiLink } from '@mui/material';
import Image from 'next/image';

const Footer: React.FC = () => {
    return (
        <Box sx={{ backgroundColor: '#f8f9fa' }} className="pad p3550">
            <Stack spacing={2} alignItems="flex-start">
                <MuiLink
                    href="https://systemica-institut.de"
                    target="_blank"
                    rel="noreferrer"
                >
                    <Image
                        src="/systemica.png"
                        width="86"
                        height="19"
                        className="mx86"
                        style={{ border: 0 }}
                        alt="Systemica Docs"
                    />
                </MuiLink>

                <Box className="defaultlink pb20 Kalender">
                    <Stack spacing={0.5}>
                        <MuiLink href="/" target="_blank" rel="noreferrer">
                            Veranstaltungen/ Kalender
                        </MuiLink>
                        <MuiLink
                            href="https://systemica-institut.de/agb"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Allgemeine Geschäftsbedingungen
                        </MuiLink>
                        <MuiLink
                            href="https://systemica-institut.de/datenschutz"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Datenschutz
                        </MuiLink>
                        <MuiLink
                            href="https://systemica-institut.de/kontakt"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Kontakt
                        </MuiLink>
                        <MuiLink
                            href="https://systemica-institut.de/impressum"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Impressum
                        </MuiLink>
                    </Stack>
                </Box>

                <Typography
                    className="defaultlink pb20 Systemica"
                    variant="body2"
                >
                    Systemica ist eine anerkannte Ausbildungsstätte nach § 6 des
                    Psychotherapeutengesetzes und institutionelles Mitglied der Deutschen
                    Gesellschaft für Systemische Therapie, Beratung und Familientherapie (DGSF).
                    <br />
                    <br />
                    © Systemica Institut GmbH. Alle Rechte vorbehalten.
                </Typography>
            </Stack>
        </Box>
    );
};

export default Footer;