'use client';

import React from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";
import { useLoading } from "@context/loading.context";
import axiosInstance from "@utils/axiosInstance";
import ForgotPassword from "@components/pages/auth/forgotPassword";
import { ForgotPasswordData } from "@app-types/auth";
import { SOMETHING_WRONG } from "@constants/index";

const ForgotPasswordPage = React.memo(() => {
    const { setLoading } = useLoading();
    const router = useRouter();

    const onSubmit = async (data: ForgotPasswordData) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post("/forgotPassword", data);
            if (response?.status === 200) {
                router.push("/login");
                toast.success(response?.data?.message);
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
            <div className={`landing-page-login-wrapper forgot-page-login-wrapper w-full flex flex-col items-center bgcolor-f8f8f8}`}>
                <ForgotPassword onSubmit={onSubmit} />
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

ForgotPasswordPage.displayName = 'ForgotPasswordPage';

export default ForgotPasswordPage;