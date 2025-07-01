'use client';

import OptionCard from "@ui-mui/optionCard";
import { Grid, Typography } from "@mui/material";
import axiosInstance from "@utils/axiosInstance";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import SupervisionIcon from "@components/icons/supervisionIcon";
import InvoiceIcon from "@components/icons/InvoiceIcon";
import SuperVisorIcon from "@components/icons/superVisorIcon";
import AccountSettingsIcon from "@components/icons/accountSettingsIcon";
import { useAuth } from "@context/auth.context";

const Home = () => {
    const router = useRouter();
    const { state } = useAuth();

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await axiosInstance.get(`/kontoeinstellungen`);
                const responseData = response?.data?.data;

                if (response?.status === 200 && responseData?.isAdmin === 1) {
                    router.push("/admin");
                } else if (response?.status === 200 && responseData?.isFirst === 1) {
                    router.push("/account-settings");
                } else if (responseData?.status !== 1) {
                    router.push("/account-settings");
                }
            } catch (error: any) {
                if (
                    error?.response?.status === 401 ||
                    error?.response?.status === 403
                ) {
                    router.push("/login");
                } else {
                    router.push("/account-settings");
                }
            }
        }

        const checkIsAdmin = localStorage.getItem("sv-is-admin");
        if (checkIsAdmin === "1") {
            router.push("/admin");
        } else {
            // fetchData();
        }
    }, [router]);

    return (
        <div className='main-content'>
            <div className='user-main-content py-14 px-44 w-full flex flex-col items-center'>
                <div className='form-middle'>
                    <Grid container>
                        <Grid size={{ xs: 12 }} sx={{ pl: 1, pr: 1 }}>
                            <Typography
                                sx={{
                                    ml: 0,
                                    fontWeight: 700,
                                    fontSize: 36,
                                    lineHeight: 1.6,
                                    color: "#363F4A",
                                    fontFamily: "Metropolis",
                                    fontStyle: "normal",
                                }}
                            >
                                Hallo {state?.userData?.firstName} {state?.userData?.lastName}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid container>
                        <Grid
                            size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                            sx={{ pl: 1, pr: 1, mt: 2 }}
                        >
                            <Typography
                                sx={{
                                    mb: 0,
                                    ml: 0,
                                    fontWeight: 700,
                                    fontSize: 20,
                                    lineHeight: 1.6,
                                    color: "#363F4A",
                                    fontFamily: "Metropolis",
                                    fontStyle: "normal",
                                }}
                            >
                                Optionen
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid container>
                        <Grid
                            size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                            sx={{ pl: 1, pr: 1, mt: 4 }}
                        >
                            <OptionCard
                                title="Supervisionstermine"
                                icon={<SupervisionIcon />}
                                onClick={() => router.push("/supervision")} // supervisionstermine
                            />
                        </Grid>
                        <Grid
                            size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                            sx={{ pl: 1, pr: 1, mt: 4 }}
                        >
                            <OptionCard
                                title="Abrechnung"
                                icon={<InvoiceIcon />}
                                onClick={() => router.push("/invoice")} // abrechnung
                            />
                        </Grid>
                    </Grid>

                    <Grid container>
                        <Grid
                            size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                            sx={{ pl: 1, pr: 1, mt: 4 }}
                        >
                            <OptionCard
                                title="Supervisand:innen"
                                icon={<SuperVisorIcon />}
                                onClick={() => router.push("/supervisee")} // supervisand
                            />
                        </Grid>
                        <Grid
                            size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                            sx={{ pl: 1, pr: 1, mt: 4 }}
                        >
                            <OptionCard
                                title="Kontoeinstellungen"
                                icon={<AccountSettingsIcon />}
                                onClick={() => router.push("/account-settings")} // kontoeinstellungen
                            />
                        </Grid>
                    </Grid>
                </div>
            </div>
        </div>
    );
};

export default Home;