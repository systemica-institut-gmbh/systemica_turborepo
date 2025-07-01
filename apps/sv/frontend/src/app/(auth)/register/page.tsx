'use client';

import React from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";
import { useAuth } from "@context/auth.context";
import { useLoading } from "@context/loading.context";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import Register from "@components/pages/auth/register";
import { RegisterFormData } from "@app-types/auth";
import { BaseApiResponse } from "@app-types/api";

const RegisterPage = React.memo(() => {
    const { dispatch } = useAuth();
    const { loading, setLoading } = useLoading();
    const router = useRouter();

    const onSubmit = async (data: RegisterFormData) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post("/register", data);
            const responseData: BaseApiResponse<{ message: string }> = response?.data;
            if (response?.status === 200) {
                dispatch({ type: "INITIAL_STATE" });
                router.push("/login");
                toast.success(responseData.data.message);
            } else {
                toast.error(SOMETHING_WRONG);
            }
        } catch (error: any) {
            if (error?.response?.status === 401 || error?.response?.status === 403) {
                router.push("/login");
            } else if (error?.response?.data?.message) {
                toast.error(error?.response?.data?.message);
            } else {
                toast.error(SOMETHING_WRONG);
            }
        }
        setLoading(false);
    };

    return (
        <>
            <div className={`landing-page-login-wrapper w-full flex flex-col items-center bgcolor-f8f8f8`}>
                <Register onSubmit={onSubmit} loading={loading} />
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

RegisterPage.displayName = 'RegisterPage';

export default RegisterPage;