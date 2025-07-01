"use client";

import { useEffect } from "react";
import { SOMETHING_WRONG } from "@constants/index";
import axiosInstance from "@utils/axiosInstance";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import InvoicePage from "@components/pages/invoice";

const Invoice = () => {
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axiosInstance.get(`/supervisee/all`);
        const responseData = response?.data?.data;
        if (response?.status === 200) {
          if (responseData?.length === 0) {
            router.push("/supervisee");
          }
        } else {
          toast.error(SOMETHING_WRONG);
        }
      } catch (error: any) {
        if (
          error?.response?.status === 401 ||
          error?.response?.status === 403
        ) {
          router.push("/login");
        } else if (error?.response?.data?.message) {
          toast.error(error?.response?.data?.message);
        } else {
          toast.error(SOMETHING_WRONG);
        }
      }
    }

    const checkIsAdmin = localStorage.getItem("sv-is-admin");
    if (checkIsAdmin === "1") {
      router.push("/landing");
    } else {
      fetchData();
    }
  }, []);

  return (
    <div className='main-content'>
      <div className='user-main-content py-14 px-44 w-full flex flex-col items-center'>
        <div className='form-middle'>
          <InvoicePage />
        </div>
      </div>
    </div>
  );
};

export default Invoice;
