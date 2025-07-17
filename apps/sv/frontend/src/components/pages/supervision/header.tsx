import { Button, Grid, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { SupervisionsHeaderProps } from '@app-types/supervision';

const SupervisionsHeader: React.FC<SupervisionsHeaderProps> = ({ onSubmit, error }) => {
    const router = useRouter();

    return (
        <div className='w-full xs:pt-4 sm:pt-0'>
            <Grid
                container
                sx={{ justifyContent: "center", alignItems: "center", pl: 4, pr: 4 }}
            >
                <Grid
                    size={{ xs: 6, sm: 2, md: 1.5, xl: 1.5 }}
                    sx={{ pl: 2, display: ["none", "block"] }}
                >
                    <Button
                        color="inherit"
                        onClick={() => router.push("/landing")}
                        sx={{
                            mr: 1,
                            background: "#E2F2F2",
                            borderRadius: 28,
                            color: "var(--color-primary)",
                            width: 111,
                            height: 42,
                            "fontFamily": "Inter"
                        }}>
                        Zurück
                    </Button>
                </Grid>
                <Grid size={{ xs: 12, sm: 8, md: 6, xl: 2.5 }}>
                    <Typography
                        sx={{
                            mt: 0,
                            mb: [4, 0],
                            fontWeight: 700,
                            fontSize: 36,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                            textAlign: ["left", "center"],
                        }}
                    >
                        Supervisionstermine
                    </Typography>
                </Grid>
                <Grid
                    size={{ xs: 6, sm: 2, md: 1.5, xl: 1.5 }}
                    sx={{ display: ["block", "none"] }}
                >
                    <Button
                        color="inherit"
                        onClick={() => router.push("/landing")}
                        sx={{
                            mr: 1,
                            background: "#E2F2F2",
                            borderRadius: 28,
                            color: "var(--color-primary)",
                            width: 111,
                            height: 42,
                            "fontFamily": "Inter"
                        }}>
                        Zurück
                    </Button>
                </Grid>

                <Grid size={{ xs: 6, sm: 2, md: 1.5, xl: 1.5 }} sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button
                        onClick={() => !error && onSubmit()}
                        type="button"
                        sx={{
                            "&:hover": {
                                background: "var(--color-primary)",
                            },
                            "background": "var(--color-primary)",
                            "borderRadius": 28,
                            "color": "#fff",
                            "width": 111,
                            "height": 42,
                            "fontFamily": "Inter"
                        }}>
                        Speichern
                    </Button>
                </Grid>
            </Grid>
        </div>
    );
};

export default SupervisionsHeader; 