'use client';

import React from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";
import { useAuth } from "@context/auth.context";
import { useLoading } from "@context/loading.context";
import axiosInstance from "@utils/axiosInstance";
import Login from "@components/pages/auth/login";
import { SOMETHING_WRONG } from "@constants/index";
import { LoginFormData, AuthUserData } from "@app-types/auth";

const LoginPage = React.memo(() => {
    const { dispatch } = useAuth();
    const { setLoading } = useLoading();
    const router = useRouter();

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post("/login", data);
            const responseData: AuthUserData = response?.data?.data;
            if (response?.status === 200) {
                localStorage.setItem("sv-loggedin", "true");
                localStorage.setItem("sv-token", responseData?.token);
                localStorage.setItem("sv-user-data", JSON.stringify(responseData));
                localStorage.setItem("sv-is-admin", responseData?.isAdmin.toString());
                dispatch({
                    type: "LOGIN",
                    payload: { isLoggedin: true, userData: responseData },
                });
                if (responseData?.isAdmin === 1) {
                    router.push("/admin");
                } else if (responseData?.isFirst === 1 || responseData?.status !== 1) {
                    router.push("/account-settings");
                } else {
                    router.push("/landing");
                }
            } else {
                setLoading(false);
                toast.error(SOMETHING_WRONG);
            }
        } catch (error: any) {
            if (error?.response?.status === 401 || error?.response?.status === 403) {
                router.push("/login");
            } else if (error?.response?.data?.message) {
                setLoading(false);
                toast.error(error?.response?.data?.message);
            } else {
                setLoading(false);
                toast.error(SOMETHING_WRONG);
            }
        }
    };

    return (
        <>
            <div className={`landing-page-login-wrapper w-full flex flex-col items-center bgcolor-f8f8f8}`}>
                <Login onSubmit={onSubmit} />
            </div>
            <div className="custom-footer">
                <div
                    id="main-outlet-wrapper"
                    className="box-border w-full grid gap-0"
                    role="main"
                >
                    <div id="main-outlet">
                        <div className="w-full">
                            <center>
                                <Image
                                    className="max-w-full"
                                    src="/home.png"
                                    alt="Systemica"
                                    width={600}
                                    height={410}
                                    priority={true}
                                />
                            </center>
                        </div>
                    </div>
                </div>
                <hr className='bg-footer-gray display h-px border-0 p-0 overflow-visible box-content' />
            </div>
        </>
    );
});

LoginPage.displayName = 'LoginPage';

export default LoginPage;
