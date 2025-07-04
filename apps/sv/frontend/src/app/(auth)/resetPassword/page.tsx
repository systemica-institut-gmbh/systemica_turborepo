"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import { useRouter, useSearchParams } from "next/navigation";
import ResetPassword from "@components/pages/auth/resetPassword";
import Image from "next/image";
import { ResetPasswordFormData } from "@app-types/auth";

const ResetPasswordPage = React.memo(() => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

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
    <>
      <div className='landing-page-login-wrapper forgot-page-login-wrapper w-full flex flex-col items-center'>
        <ResetPassword onSubmit={onSubmit} loading={loading} />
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

ResetPasswordPage.displayName = "ResetPassword";

export default ResetPasswordPage;