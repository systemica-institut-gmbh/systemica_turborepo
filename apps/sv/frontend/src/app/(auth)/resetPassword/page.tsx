"use client";

import React, { Suspense } from "react";
import toast from "react-hot-toast";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import { useRouter, useSearchParams } from "next/navigation";
import ResetPassword from "@components/pages/auth/resetPassword";
import { ResetPasswordFormData } from "@app-types/auth";
import { useLoading } from "@context/loading.context";

const ResetPasswordContent = React.memo(() => {
    const router = useRouter();
    const { loading, setLoading } = useLoading();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const onSubmit = async (data: ResetPasswordFormData) => {
        setLoading(true);
        try {
            const response = await axiosInstance.post("/changePassword", {
                token: token,
                password: data?.password,
            });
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
        <div className="landing-page-login-wrapper forgot-page-login-wrapper flex w-full flex-col items-center">
            <ResetPassword onSubmit={onSubmit} loading={loading} />
        </div>
    );
});

ResetPasswordContent.displayName = "ResetPasswordContent";

const ResetPasswordPage = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordContent />
        </Suspense>
    );
};

export default ResetPasswordPage;
