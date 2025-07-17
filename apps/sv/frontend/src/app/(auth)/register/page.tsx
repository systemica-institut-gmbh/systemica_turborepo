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

const RegisterPage = React.memo(() => {
    const { dispatch } = useAuth();
    const { loading, setLoading } = useLoading();
    const router = useRouter();

    const onSubmit = async (data: RegisterFormData) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post("/register", data);
            const responseData = response?.data;
            if (response?.status === 200) {
                dispatch({ type: "INITIAL_STATE" });
                router.push("/login");
                toast.success(responseData?.message);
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
        <div className={`landing-page-login-wrapper w-full flex flex-col items-center bgcolor-f8f8f8`}>
            <Register onSubmit={onSubmit} loading={loading} />
        </div>
    );
});

RegisterPage.displayName = 'RegisterPage';

export default RegisterPage;